#!/usr/bin/env node
/**
 * Emit the section kit as a shadcn registry.
 *
 * The sections are authored once in `packages/sections/src`, where they are
 * type-checked, linted, tested and rendered in Storybook like every other
 * package here. This script turns them into registry items a project can
 * install with `npx shadcn add`, and refuses to emit anything that breaks the
 * three rules that make the kit worth having:
 *
 *   1. every colour comes from a token defined in `packages/ui/src/styles/theme.css`,
 *      so a section cannot drift from the AA-gated palette;
 *   2. no raw colour literal (#hex, rgb(), oklch()) appears in a section;
 *   3. every name a section imports from `@/components`, `@/layouts` or
 *      `@/shared` is actually exported by `@paalstack/react-ui`.
 *
 * The emitted item is self-contained: the shared shell is inlined next to the
 * section, aliases are rewritten to the public package, and relative imports
 * are pointed at the emitted filenames.
 *
 * Usage:  node scripts/sections-kit/generate.mjs [--check]
 *         --check  validate without writing (used by CI)
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const SRC = path.join(ROOT, 'packages/sections/src');
const MANIFEST = path.join(ROOT, 'packages/sections/sections.manifest.json');
const THEME = path.join(ROOT, 'packages/ui/src/styles/theme.css');
const OUT = path.join(ROOT, 'registry');
const PUBLIC_PACKAGE = '@paalstack/react-ui';
const REGISTRY_TYPE = 'registry:block';

const checkOnly = process.argv.includes('--check');
const problems = [];
const fail = (scope, message) => problems.push(`${scope}: ${message}`);
const read = (file) => fs.readFileSync(file, 'utf8');

/* ── tokens ──────────────────────────────────────────────────────────────── */

const tokenNames = new Set([...read(THEME).matchAll(/--color-([a-z0-9-]+)\s*:/g)].map((match) => match[1]));

/** Utilities that share a namespace with colours but are not colours. Without
 * this the gate would reject `text-sm` for not being a token. */
const NOT_A_COLOUR = new Set([
  'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl', '9xl',
  'left', 'center', 'right', 'justify', 'start', 'end', 'balance', 'pretty', 'wrap', 'nowrap',
  'ellipsis', 'clip', 'transparent', 'current', 'inherit', 'none', 'auto',
  'b', 't', 'l', 'r', 'x', 'y', 's', 'e', '0', '1', '2', '3', '4', '8', 'collapse', 'separate',
  'inset',
]);

const COLOUR_UTILITY =
  /(?:^|-)(bg|text|border|ring|outline|fill|stroke|from|via|to|divide|shadow|placeholder|caret|decoration|accent)-(.+)$/;

/** Check every class in a string: a colour utility must name a palette token. */
function checkClasses(classes, scope) {
  const bad = [];

  for (const token of classes.split(/\s+/)) {
    if (!token) continue;

    // Strip variant prefixes (hover:, dark:, data-[side=bottom]:, sm:) and keep
    // the utility itself, then drop an opacity suffix.
    const utility = token.replace(/^[^\s:]*:/g, '');
    const parsed = utility.match(COLOUR_UTILITY);
    if (!parsed) continue;

    const value = parsed[2].replace(/\/\d+$/, '').replace(/^\[.*\]$/, '').replace(/\/.*$/, '');
    if (tokenNames.has(value) || NOT_A_COLOUR.has(value)) continue;

    bad.push(`${token} (no --color-${value})`);
  }

  if (bad.length) {
    fail(scope, `colour class is not a palette token: ${[...new Set(bad)].join(', ')}`);
  }
}

function checkSource(raw, scope) {
  if (/#[0-9a-f]{3,8}\b/i.test(raw)) fail(scope, 'contains a raw hex colour');
  if (/\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\s*\(/i.test(raw)) fail(scope, 'contains a raw colour function');

  for (const match of raw.matchAll(/className=(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/g)) {
    checkClasses(match[1] ?? match[2] ?? match[3] ?? '', scope);
  }
}

/* ── what the public package actually exports ────────────────────────────── */

const resolveModule = (base) =>
  [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')].find(
    (candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile(),
  ) ?? base;

function exportedNames(indexFile) {
  const names = new Set();
  const seen = new Set();

  const walk = (file) => {
    if (seen.has(file) || !fs.existsSync(file)) return;
    seen.add(file);
    const source = read(file);

    for (const match of source.matchAll(/export\s+(?:function|const|class)\s+([A-Za-z_$][\w$]*)/g)) {
      names.add(match[1]);
    }
    for (const match of source.matchAll(/export\s*(?:type\s*)?\{([^}]*)\}/g)) {
      for (const part of match[1].split(',')) {
        const alias = part.trim().split(/\s+as\s+/).pop();
        if (alias) names.add(alias.trim());
      }
    }
    for (const match of source.matchAll(/export\s*\*\s*from\s*['"]([^'"]+)['"]/g)) {
      const specifier = match[1];
      const [aliasPackage, ...rest] = specifier.replace(/^@\//, '').split('/');
      walk(
        resolveModule(
          specifier.startsWith('@/')
            ? path.join(ROOT, 'packages', aliasPackage, 'src', ...rest)
            : path.resolve(path.dirname(file), specifier),
        ),
      );
    }
  };

  walk(indexFile);
  return names;
}

const publicExports = exportedNames(path.join(ROOT, 'packages/ui/src/index.ts'));

/* ── rewrite: aliases become the public package ──────────────────────────── */

const ALIASED_IMPORT =
  /import\s+(type\s+)?\{([^}]*)\}\s+from\s+['"]@\/(?:components|layouts|shared|icons|hooks|providers)\/[^'"]+['"];?\n?/g;

function toPublicImports(source, scope) {
  const imported = [];

  let rewritten = source.replace(ALIASED_IMPORT, (_match, _type, names) => {
    for (const part of names.split(',')) {
      const cleaned = part.trim();
      if (cleaned) imported.push(cleaned);
    }
    return '';
  });

  if (!imported.length) return rewritten;

  const unique = [...new Set(imported)];
  for (const name of unique) {
    const bare = name.replace(/^type\s+/, '').split(/\s+as\s+/).pop().trim();
    if (!publicExports.has(bare)) {
      fail(scope, `imports ${bare}, which ${PUBLIC_PACKAGE} does not export`);
    }
  }

  const statement = `import { ${unique.join(', ')} } from '${PUBLIC_PACKAGE}';\n`;
  const firstImport = rewritten.search(/^import /m);
  rewritten =
    firstImport === -1
      ? `${statement}\n${rewritten}`
      : `${rewritten.slice(0, firstImport)}${statement}${rewritten.slice(firstImport)}`;

  return rewritten;
}

/* ── collect one section and everything it imports from this repo ────────── */

const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

function sectionFiles(dir) {
  const base = path.join(SRC, dir);
  const entry = fs
    .readdirSync(base)
    .filter((file) => file.endsWith('.tsx') && !file.includes('.stories.') && !file.includes('.test.'))
    .map((file) => path.join(base, file))
    .find((file) => read(file).includes('export const'));

  if (!entry) throw new Error(`no component file in ${dir}`);

  // Pass 1: collect the entry and every relative import that lives in the
  // sections source, depth first.
  const collected = new Map();

  const collect = (file) => {
    if (collected.has(file)) return;
    collected.set(file, `${kebab(path.basename(file).replace(/\.tsx?$/, ''))}.tsx`);
    const raw = read(file);
    checkSource(raw, path.relative(ROOT, file));

    for (const match of raw.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
      const resolved = resolveModule(path.resolve(path.dirname(file), match[1]));
      if (resolved.startsWith(SRC)) collect(resolved);
    }
  };

  collect(entry);

  // Pass 2: emit, pointing relative imports at the emitted filenames.
  const files = [];
  let index = 0;

  for (const [file, emittedName] of collected) {
    const raw = read(file);
    const withRelative = raw.replace(/from\s+['"](\.[^'"]+)['"]/g, (match, specifier) => {
      const target = collected.get(resolveModule(path.resolve(path.dirname(file), specifier)));
      return target ? `from './${target.replace(/\.tsx$/, '')}'` : match;
    });

    const content = `${toPublicImports(withRelative, path.relative(ROOT, file)).replace(/\n{3,}/g, '\n\n').trimEnd()}\n`;

    if (/from\s+['"]@\//.test(content)) {
      fail(`registry/${emittedName}`, 'still imports an internal alias after rewrite');
    }

    files.push({
      path: `components/sections/${emittedName}`,
      type: index === 0 ? REGISTRY_TYPE : 'registry:component',
      content,
    });
    index += 1;
  }

  return files;
}

/* ── run ─────────────────────────────────────────────────────────────────── */

const manifest = JSON.parse(read(MANIFEST));
const items = manifest.sections.map((section) => {
  const files = sectionFiles(section.dir);
  const hash = crypto
    .createHash('sha256')
    .update(files.map((file) => `${file.path}\n${file.content}`).join('\n'))
    .digest('hex')
    .slice(0, 12);

  return {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: section.name,
    type: REGISTRY_TYPE,
    title: section.title,
    description: section.description,
    author: manifest.author,
    dependencies: [PUBLIC_PACKAGE],
    registryDependencies: [],
    files,
    meta: { checksum: hash, section: section.dir },
  };
});

for (const item of items) {
  for (const key of ['$schema', 'name', 'type', 'files']) {
    if (!item[key]) fail(item.name, `missing ${key}`);
  }
  if (!['registry:block', 'registry:component', 'registry:ui'].includes(item.type)) {
    fail(item.name, `unexpected type ${item.type}`);
  }
  if (!item.files.length) fail(item.name, 'has no files');
  if (!item.files.some((file) => file.type === REGISTRY_TYPE)) fail(item.name, 'has no entry file');
}

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: manifest.name,
  homepage: manifest.homepage,
  items: items.map(({ files, ...rest }) => ({
    ...rest,
    files: files.map(({ path: filePath, type }) => ({ path: filePath, type })),
  })),
};

const totalBytes = items.reduce(
  (sum, item) => sum + item.files.reduce((fileSum, file) => fileSum + Buffer.byteLength(file.content), 0),
  0,
);

console.log(`sections-kit: ${items.length} items, ${tokenNames.size} palette tokens in scope`);
for (const item of items) {
  const bytes = item.files.reduce((sum, file) => sum + Buffer.byteLength(file.content), 0);
  console.log(
    `  ${item.name.padEnd(16)} ${String(item.files.length).padStart(2)} file(s) ${String(bytes).padStart(6)} B  ${item.meta.checksum}`,
  );
}
console.log(`  ${''.padEnd(16)} total ${(totalBytes / 1024).toFixed(1)} KiB`);

if (problems.length) {
  console.error(`\nsections-kit: ${problems.length} problem(s)`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

if (checkOnly) {
  console.log('\nsections-kit: check passed, nothing written');
  process.exit(0);
}

fs.mkdirSync(path.join(OUT, 'r'), { recursive: true });
for (const item of items) {
  fs.writeFileSync(path.join(OUT, 'r', `${item.name}.json`), `${JSON.stringify(item, null, 2)}\n`);
}
fs.writeFileSync(path.join(OUT, 'registry.json'), `${JSON.stringify(registry, null, 2)}\n`);

console.log(`\nsections-kit: wrote registry/registry.json and ${items.length} items to registry/r/`);

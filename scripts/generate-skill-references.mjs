#!/usr/bin/env node
/**
 * Regenerate the shipped skill's reference inventories from source.
 *
 * `skills/paalstack-react-ui/references/` is what an agent reads when it works in
 * a project that installs the library, and it ships inside the npm tarballs. Hand
 * maintenance drifts: the component inventory was two months behind the source and
 * still said 63 components when there were 77.
 *
 * This reads the source and writes three files:
 *
 *   references/component-inventory.md   every component, its parts, its props, its variants
 *   references/hooks-inventory.md       every hook, its signature, params and return
 *   references/icons-inventory.md        every icon namespace, the react-icons set behind it, counts
 *
 * Output is deterministic: same source, same bytes, no timestamps.
 *
 * Usage: node scripts/generate-skill-references.mjs [--check]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const OUT = path.join(ROOT, 'skills/paalstack-react-ui/references');
const COMPONENTS = path.join(ROOT, 'packages/components/src');
const HOOKS = path.join(ROOT, 'packages/hooks/src');
const ICONS_SRC = path.join(ROOT, 'packages/icons/src');

const checkOnly = process.argv.includes('--check');
const read = (file) => fs.readFileSync(file, 'utf8');
const readSafe = (file) => (fs.existsSync(file) ? read(file) : '');
const dirs = (dir) => fs.readdirSync(dir).filter((entry) => fs.statSync(path.join(dir, entry)).isDirectory());

/** Every .ts/.tsx in a directory tree, minus stories and tests. */
function sources(dir) {
  const out = [];
  const walk = (current) => {
    for (const entry of fs.readdirSync(current)) {
      const full = path.join(current, entry);
      if (fs.statSync(full).isDirectory()) {
        walk(full);
      } else if (/\.tsx?$/.test(entry) && !/\.(stories|test)\.tsx?$/.test(entry)) {
        out.push({ path: full, source: read(full) });
      }
    }
  };
  walk(dir);
  return out.sort((a, b) => a.path.localeCompare(b.path));
}

/* ── shared parsing ──────────────────────────────────────────────────────── */

const NAMED_EXPORT = /export\s*\{([^}]*)\}/g;
const DECL_EXPORT = /export\s+(?:const|function|class)\s+([A-Za-z_$][\w$]*)/g;

function exportedNames(source) {
  const names = new Set();
  for (const match of source.matchAll(NAMED_EXPORT)) {
    for (const part of match[1].split(',')) {
      const alias = part.trim().split(/\s+as\s+/).pop();
      if (alias) names.add(alias.trim());
    }
  }
  for (const match of source.matchAll(DECL_EXPORT)) names.add(match[1]);
  return [...names];
}

/**
 * The doc comment that sits directly above a declaration. Walking backwards from
 * the declaration and demanding nothing but whitespace in between is what stops
 * this picking up an inline prop comment from a hundred lines earlier.
 */
function docFor(source, name) {
  const declaration = new RegExp(`(?:export\\s+)?(?:const|function|class|interface|type)\\s+${name}\\b`);
  const match = declaration.exec(source);
  if (!match) return null;

  // Take the nearest doc block whose only separation from the declaration is
  // whitespace and line comments, so a `// ─── Props API ───` divider does not
  // hide the doc, and an inline prop comment far above is not mistaken for it.
  const between = (blockEnd, declStart) =>
    source
      .slice(blockEnd, declStart)
      .replace(/\/\/[^\n]*/g, '')
      .trim();

  let best = null;
  for (const block of source.matchAll(/\/\*\*([\s\S]*?)\*\//g)) {
    const blockEnd = block.index + block[0].length;
    if (blockEnd > match.index) break;
    if (between(blockEnd, match.index) === '') best = block;
  }
  if (!best) return null;

  return best[1]
    .split('\n')
    .map((line) => line.replace(/^\s*\*?\s?/, '').trimEnd())
    .filter((line) => line && !line.startsWith('@'));
}

function firstSentence(lines) {
  if (!lines?.length) return null;
  const text = lines.join(' ').replace(/\s+/g, ' ');
  const sentence = text.split(/(?<=\.)\s/)[0].trim();
  return sentence.length > 240 ? `${sentence.slice(0, 237)}...` : sentence;
}

/**
 * Required/optional keys of a props type, one level deep.
 *
 * A discriminated union (Form's field items, for instance) would otherwise dump
 * every branch's keys into one line with duplicates, so unions are detected and
 * reported as such with their distinct key set.
 */
function propsOf(source) {
  const found = new Map();
  const pattern = /(?:interface|type)\s+([A-Z]\w*Props|Props)\b\s*(?:<[^>]*>)?\s*([^{=]*)[={]/g;

  for (const match of source.matchAll(pattern)) {
    const [, name, rawHeader] = match;
    const tail = source.slice(match.index + match[0].length);

    let depth = 1;
    let index = 0;
    while (index < tail.length && depth > 0) {
      if (tail[index] === '{') depth += 1;
      else if (tail[index] === '}') depth -= 1;
      index += 1;
    }
    const body = tail.slice(0, index - 1).replace(/^\s*>?\s*/, '');

    // Top-level `|` means the type is a union of object literals, not one shape.
    let level = 0;
    let unions = 0;
    for (const char of body) {
      if ('{([<'.includes(char)) level += 1;
      else if ('})]>'.includes(char)) level -= 1;
      else if (char === '|' && level === 0) unions += 1;
    }

    const keys = [...body.matchAll(/^\s{2}([a-zA-Z_$][\w$]*)(\??)\s*:/gm)];
    const unique = (predicate) => [...new Set(keys.filter(predicate).map((match) => match[1]))];

    let header = rawHeader;
    if (header.trimStart().startsWith('<')) {
      let depth = 0;
      let cut = 0;
      for (let i = header.indexOf('<'); i < header.length; i += 1) {
        if (header[i] === '<') depth += 1;
        else if (header[i] === '>') {
          depth -= 1;
          if (depth === 0) {
            cut = i + 1;
            break;
          }
        }
      }
      header = header.slice(cut);
    }
    const extendsMatch = header.match(/extends\s+([^{]+)/);

    found.set(name, {
      required: unique((match) => match[2] !== '?'),
      optional: unique((match) => match[2] === '?'),
      extends: extendsMatch ? tidy(extendsMatch[1]) : null,
      branches: unions + 1 > 1 ? unions + 1 : 0,
    });
  }

  return found;
}

/** cva variant groups and their options. */
function variantsOf(source) {
  const groups = new Map();
  for (const match of source.matchAll(/variants\s*:\s*\{/g)) {
    const tail = source.slice(match.index + match[0].length);
    let depth = 1;
    let index = 0;
    while (index < tail.length && depth > 0) {
      if (tail[index] === '{') depth += 1;
      else if (tail[index] === '}') depth -= 1;
      index += 1;
    }
    for (const group of tail.slice(0, index).matchAll(/^\s{2,}([a-zA-Z][\w-]*)\s*:\s*\{([\s\S]*?)^\s{2,}\}/gm)) {
      const options = [...group[2].matchAll(/^\s{2,}([a-zA-Z][\w-]*)\s*:/gm)].map(([, option]) => option);
      if (options.length) groups.set(group[1], options);
    }
  }
  return groups;
}

/**
 * A hook's declaration as a reader would write it: name, type parameters,
 * parameter list and return type.
 *
 * The type-parameter block is skipped with its own depth counter before looking
 * for the parameter list, because a generic like `T extends (...args: never[])`
 * contains parentheses and a naive scan to the first `(` cuts the signature in
 * half. A declaration that is not a function (a ternary choosing between two
 * effect hooks, for instance) is rendered as the value it is.
 */
function signatureOf(source, name) {
  const match =
    new RegExp(`export\\s+(?:const|function)\\s+${name}\\b`).exec(source) ??
    new RegExp(`(?:^|\\n)\\s*(?:export\\s+)?(?:const|function)\\s+${name}\\b`).exec(source);
  if (!match) return null;

  let index = match.index + match[0].length;
  const skipWhitespace = () => {
    while (index < source.length && /\s/.test(source[index])) index += 1;
  };

  skipWhitespace();

  // `export const useX = <T>(...) => ...` — the assignment sits between the name
  // and the type parameters, and leaving it in place makes the scan look for a
  // value instead of a signature.
  if (source[index] === '=') {
    index += 1;
    skipWhitespace();
  }

  let generics = '';
  if (source[index] === '<') {
    let depth = 0;
    const from = index;
    while (index < source.length) {
      // `T extends (...args: never[]) => unknown` puts a `>` inside the
      // constraint; counting it closes the block early and the parameter list
      // is then read as a return value.
      if (source[index] === '=' && source[index + 1] === '>') {
        index += 2;
        continue;
      }
      if (source[index] === '<') depth += 1;
      else if (source[index] === '>') {
        depth -= 1;
        if (depth === 0) {
          index += 1;
          break;
        }
      }
      index += 1;
    }
    generics = source.slice(from, index);
    skipWhitespace();
  }

  if (source[index] !== '(') {
    const value = source.slice(match.index + match[0].length).match(/^\s*=\s*([^;\n]+)/)?.[1];
    return value ? tidy(`${name} = ${value}`) : null;
  }

  const paramsStart = index;
  let depth = 0;
  while (index < source.length) {
    if (source[index] === '(') depth += 1;
    else if (source[index] === ')') {
      depth -= 1;
      if (depth === 0) {
        index += 1;
        break;
      }
    }
    index += 1;
  }

  const params = source.slice(paramsStart, index);

  // Return type: from the `:` after the parameter list to the `=>` that ends it.
  // Nested parentheses in `((instance: HTMLElement | null) => void)` mean the
  // first `=>` is not the terminator.
  let returns = '';
  let cursor = index;
  while (cursor < source.length && /\s/.test(source[cursor])) cursor += 1;
  if (source[cursor] === ':') {
    const from = cursor + 1;
    let depth = 0;
    cursor = from;
    while (cursor < source.length) {
      const char = source[cursor];
      // A `{` at depth 0 opens the function body, so it ends the return type
      // before it is counted as nesting.
      if (depth === 0 && char === '{') break;
      if ('([{'.includes(char)) depth += 1;
      else if (')]}'.includes(char)) depth -= 1;
      else if (depth === 0 && char === '=' && source[cursor + 1] === '>') break;
      cursor += 1;
    }
    returns = source.slice(from, cursor).trim();
  }

  return tidy(`${name}${generics.trim()}${params}${returns ? `: ${returns}` : ''}`);
}

/** Collapse whitespace and close the gaps TypeScript formatting leaves behind. */
function tidy(text) {
  return text
    .replace(/\s+/g, ' ')
    .replace(/\(\s+/g, '(')
    .replace(/<\s+/g, '<')
    .replace(/\s+>/g, '>')
    .replace(/\s+,/g, ',')
    .replace(/\s+\)/g, ')')
    .replace(/,\)/g, ')')
    .trim();
}

function rawDocFor(source, name) {
  const declaration =
    new RegExp(`export\\s+(?:const|function)\\s+${name}\\b`).exec(source) ??
    new RegExp(`(?:^|\\n)\\s*(?:export\\s+)?(?:const|function)\\s+${name}\\b`).exec(source);
  if (!declaration) return '';

  let cursor = declaration.index - 1;
  while (cursor >= 0 && /\\s/.test(source[cursor])) cursor -= 1;
  if (cursor < 1 || source[cursor] !== '/' || source[cursor - 1] !== '*') return '';

  const end = cursor + 1;
  const start = source.lastIndexOf('/**', end);
  return start === -1 ? '' : source.slice(start + 3, end - 2);
}

const slotsOf = (source) => [...new Set([...source.matchAll(/data-slot="([^"]+)"/g)].map(([, slot]) => slot))];
const list = (items) => items.filter(Boolean).join(', ');

/* ── components ──────────────────────────────────────────────────────────── */

function componentSection(dir) {
  const files = sources(path.join(COMPONENTS, dir));
  if (!files.length) return null;

  const merged = files.map((file) => file.source).join('\n');
  const exports = exportedNames(merged);
  const declaredTypes = new Set(
    [...merged.matchAll(/(?:interface|type)\s+([A-Z]\w*)\b/g)].map(([, name]) => name),
  );
  const components = exports.filter(
    (name) => /^[A-Z][a-zA-Z0-9]*$/.test(name) && !/^[A-Z0-9_]+$/.test(name) && !declaredTypes.has(name),
  );
  const hooks = exports.filter((name) => /^use[A-Z]/.test(name));

  const main = components.find((name) => name.toLowerCase() === dir.toLowerCase()) ?? components[0] ?? dir;
  const doc = docFor(merged, main) ?? docFor(merged, `${main}Root`) ?? [];
  const description = firstSentence(doc.filter((line) => !new RegExp(`^${main}\\s+Component$`, 'i').test(line)));

  const props = propsOf(merged);
  const variants = variantsOf(merged);
  const slots = slotsOf(merged);

  const shorten = (text, limit = 180) => (text.length > limit ? `${text.slice(0, limit - 3)}...` : text);

  const lines = [`### ${dir}`, ''];
  if (description) lines.push(description, '');
  lines.push(`- exports: ${list(components.sort()) || '(types only)'}`);
  if (hooks.length) lines.push(`- hooks: ${list(hooks.sort())}`);

  for (const [name, info] of [...props.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    const parts = [];
    if (info.required.length) parts.push(`required: ${shorten(list(info.required))}`);
    if (info.optional.length) parts.push(`optional: ${shorten(list(info.optional))}`);
    if (info.branches) parts.push(`${info.branches}-branch union, keys merged`);
    if (!parts.length) parts.push('no plain object keys');
    if (info.extends) parts.push(`extends ${shorten(info.extends, 90)}`);
    lines.push(`- \`${name}\` ${parts.join(' | ')}`);
  }

  for (const [group, options] of [...variants.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    lines.push(`- variant \`${group}\`: ${list(options)}`);
  }
  if (slots.length) lines.push(`- data-slot: ${shorten(list(slots), 160)}`);
  lines.push('');

  return { text: lines.join('\n'), components: components.length };
}

function writeComponentInventory() {
  const sections = [];
  let total = 0;
  for (const dir of dirs(COMPONENTS).sort()) {
    const section = componentSection(dir);
    if (!section) continue;
    sections.push(section.text);
    total += section.components;
  }

  const header = [
    '# Component inventory',
    '',
    `Every component exported by \`@paalstack/react-ui\`: ${dirs(COMPONENTS).length} directories, ${total} exported component names.`,
    'Generated from `packages/components/src` by `pnpm skills:references`; do not hand-edit.',
    '',
    'Read this before writing UI against the library. The props listed are the keys of the',
    '`*Props` interface in the source, required ones first; a component whose props extend',
    'another interface also inherits those keys. Conventions (the two-API rule, the props API',
    'being the default) live in `SKILL.md`.',
    '',
    'Sub-parts matter: a component that exports `X, XRoot, XTrigger, XContent` supports both',
    'a props API and a composition API, and the props API is the default choice.',
    '',
    '---',
    '',
  ].join('\n');

  return `${header}\n${sections.join('\n')}`;
}

/* ── hooks ───────────────────────────────────────────────────────────────── */

function hookSection(dir) {
  const files = sources(path.join(HOOKS, dir));
  if (!files.length) return null;

  const chunks = [];

  for (const { source } of files) {
    const names = exportedNames(source).filter((name) => /^use[A-Z]/.test(name));
    for (const name of names) {
      const doc = docFor(source, name);
      const description = firstSentence(doc);
      const signature = signatureOf(source, name) ?? name;
      const clean = (text) => text.replace(/\s+/g, ' ').trim().replace(/^[-–]\s*/, '');

      // Tag blocks first: a @param or @returns whose text wraps onto the next
      // line otherwise arrives cut in half.
      const tags = rawDocFor(source, name)
        .split(/(?:^|\n)\s*\*?\s*@/)
        .slice(1)
        .map((block) => {
          const trimmed = block.replace(/\n\s*\*?\s*/g, ' ').trim();
          const [tag, ...rest] = trimmed.split(/\s+/);
          return { tag, text: rest.join(' ') };
        });

      const params = tags
        .filter((entry) => entry.tag === 'param')
        .map((entry) => {
          const stripped = entry.text.replace(/^\{(?:[^{}]|\{[^{}]*\})*\}\s*/, '');
          const [param, ...text] = stripped.split(/\s+/);
          return `${param}: ${clean(text.join(' '))}`;
        });

      const returnsTag = tags.find((entry) => entry.tag === 'returns' || entry.tag === 'return');
      const returns = returnsTag ? clean(returnsTag.text) : null;
      const template = tags.find((entry) => entry.tag === 'template')?.text.split(/\s+/)[0] ?? null;

      const entry = [`### ${name}`, ''];
      if (description) entry.push(description, '');
      entry.push('```ts', signature.trim(), '```', '');
      if (template) entry.push(`- type param: \`${template}\``);
      for (const param of params) if (param.trim().length > 2) entry.push(`- ${param}`);
      if (returns) entry.push(`- returns: ${returns}`);
      entry.push('');
      chunks.push(entry.join('\n'));
    }
  }

  return chunks.length ? chunks.join('\n') : null;
}

function writeHooksInventory() {
  const sections = [];
  let count = 0;
  let documented = 0;
  for (const dir of dirs(HOOKS).sort()) {
    const section = hookSection(dir);
    if (!section) continue;
    sections.push(section);
    const entries = section.split(/^### /m).slice(1);
    count += entries.length;
    documented += entries.filter((entry) => {
      const head = entry.split('```ts')[0].split('\n').slice(1).join(' ');
      return head.trim().length > 0;
    }).length;
  }

  const header = [
    '# Hooks inventory',
    '',
    `${count} exported hooks across ${dirs(HOOKS).length} directories in \`@paalstack/react-hooks\`, re-exported by \`@paalstack/react-ui\`.`,
    `${documented} carry a doc comment in source and list their parameters; the rest show the signature only, which is still the authority on argument order and defaults.`,
    'Generated from `packages/hooks/src` by `pnpm skills:references`; do not hand-edit.',
    '',
    'Signatures are copied from the source declaration, so the argument order and the',
    'defaults are the ones that actually apply. Rules of Hooks still apply: call these',
    'during render, never inside an effect or a callback of another hook.',
    '',
    '---',
    '',
  ].join('\n');

  return `${header}\n${sections.join('\n')}`;
}

/* ── icons ───────────────────────────────────────────────────────────────── */

function iconSets() {
  const sets = [];
  for (const namespace of dirs(ICONS_SRC)) {
    const barrel = readSafe(path.join(ICONS_SRC, namespace, 'index.ts'));
    const upstream = barrel.match(/from 'react-icons\/([a-z0-9]+)'/)?.[1];
    if (!upstream) continue;

    const types = readSafe(path.join(ROOT, 'node_modules/react-icons', upstream, 'index.d.ts'));
    const count = (types.match(/export declare const /g) ?? []).length;
    const all = [...types.matchAll(/export declare const (\w+)/g)].map(([, name]) => name);
    const sample = all.length ? [all[0], all[Math.floor(all.length / 2)], all[all.length - 1]] : [];

    sets.push({ namespace, upstream, count, sample });
  }
  return sets.sort((a, b) => a.namespace.localeCompare(b.namespace));
}

function writeIconsInventory() {
  const sets = iconSets();
  const pkg = JSON.parse(readSafe(path.join(ROOT, 'packages/icons/package.json')) || '{}');
  const total = sets.reduce((sum, set) => sum + set.count, 0);

  const lines = [
    '# Icons inventory',
    '',
    `${sets.length} icon namespaces, ${total} icons, all of them re-exports of react-icons sets.`,
    'Generated from `packages/icons/src` by `pnpm skills:references`; do not hand-edit.',
    '',
    '## How to import',
    '',
    '```tsx',
    "// in a consumer project",
    "import { LuSearch, LuPlus } from '@paalstack/react-icons/lu';",
    '',
    '// inside this monorepo',
    "import { LuSearch } from '@/icons/lu';",
    '',
    '// the package root re-exports every set (large; prefer a namespace subpath)',
    "import { LuSearch } from '@paalstack/react-icons';",
    '```',
    '',
    'Each namespace is a subpath export of the package:',
    `\`${Object.keys(pkg.exports ?? {}).filter((key) => key !== '.' && key !== './lib').join('`, `')}\`.`,
    '',
    '## Namespaces',
    '',
    '| namespace | react-icons set | icons | examples |',
    '|---|---|---:|---|',
    ...sets.map((set) => `| \`${set.namespace}\` | \`${set.upstream}\` | ${set.count} | ${list(set.sample)} |`),
    '',
    '## Pitfalls',
    '',
    '- **Names differ from `lucide-react`.** This is `react-icons/lu`, not the lucide-react',
    '  package: `LuHome` does not exist, `LuHouse` does. Read the set before naming an icon.',
    '- **An icon that does not exist fails at type-check, not at runtime**, so a wrong name is',
    '  caught by `tsc` — but only if the story or component is actually in the compiled graph.',
    '- **The root import pulls every set into the bundle.** Always import the namespace subpath',
    '  (`@paalstack/react-icons/lu`) in application code.',
    '- **Tree-shaking depends on named imports.** Destructuring an icons object at runtime keeps',
    '  the whole set; import the icons by name.',
    '',
  ];

  return lines.join('\n');
}

/* ── run ─────────────────────────────────────────────────────────────────── */

const files = {
  'component-inventory.md': writeComponentInventory(),
  'hooks-inventory.md': writeHooksInventory(),
  'icons-inventory.md': writeIconsInventory(),
};

let changed = 0;
for (const [name, content] of Object.entries(files)) {
  const target = path.join(OUT, name);
  const current = readSafe(target);
  const status = current === content ? 'unchanged' : 'written';
  if (status === 'written' && !checkOnly) fs.writeFileSync(target, content);
  if (status === 'written') changed += 1;
  console.log(`  ${name.padEnd(26)} ${String(content.length).padStart(7)} B  ${status}`);
}

if (checkOnly) {
  if (changed) {
    console.error(`\nskill references are stale (${changed} file(s) differ); run pnpm skills:references`);
    process.exit(1);
  }
  console.log('\nskill references are current');
}

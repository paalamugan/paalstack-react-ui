#!/usr/bin/env node
/**
 * Prove the emitted registry actually compiles.
 *
 * `generate.mjs` checks that every class is a palette token and every import is
 * a real export. It cannot tell whether the emitted files type-check as a
 * standalone project, which is what a client gets after `npx shadcn add`.
 *
 * This script materialises every item from `registry/r/*.json` into a scratch
 * directory, points `@paalstack/react-ui` at the real source index so the check
 * runs against the current API rather than a stale dist, and runs `tsc`.
 *
 * Usage: node scripts/sections-kit/verify.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const REGISTRY = path.join(ROOT, 'registry/r');
const SCRATCH = path.join(ROOT, '.sections-verify');

if (!fs.existsSync(REGISTRY)) {
  console.error('sections-kit: registry/r is missing, run generate.mjs first');
  process.exit(1);
}

fs.rmSync(SCRATCH, { recursive: true, force: true });
fs.mkdirSync(path.join(SCRATCH, 'components/sections'), { recursive: true });

const items = fs
  .readdirSync(REGISTRY)
  .filter((file) => file.endsWith('.json'))
  .map((file) => JSON.parse(fs.readFileSync(path.join(REGISTRY, file), 'utf8')));

let written = 0;
for (const item of items) {
  for (const file of item.files) {
    const target = path.join(SCRATCH, file.path);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, file.content);
    written += 1;
  }
}

fs.writeFileSync(path.join(SCRATCH, 'css.d.ts'), "declare module '*.css';\n");

// The library barrel re-exports through `@/` aliases, so the scratch project
// needs both its own `@paalstack/react-ui` mapping and the repo's aliases,
// rebased onto the scratch directory.
const rootPaths = JSON.parse(fs.readFileSync(path.join(ROOT, 'tsconfig.json'), 'utf8')).compilerOptions.paths;
const paths = Object.fromEntries(Object.entries(rootPaths).map(([key, value]) => [key, value.map((p) => p.replace('./', '../'))]));
paths['@paalstack/react-ui'] = ['../packages/ui/src/index.ts'];

fs.writeFileSync(
  path.join(SCRATCH, 'tsconfig.json'),
  `${JSON.stringify(
    {
      compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'bundler',
        jsx: 'react-jsx',
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        esModuleInterop: true,
        baseUrl: '.',
        types: ['node'],
        paths,
      },
      include: ['components/**/*.tsx', 'css.d.ts'],
    },
    null,
    2,
  )}\n`,
);

console.log(`sections-kit: materialised ${written} file(s) from ${items.length} item(s)`);

try {
  execFileSync('npx', ['tsc', '--noEmit', '-p', path.join(SCRATCH, 'tsconfig.json')], {
    cwd: ROOT,
    stdio: 'pipe',
  });
  console.log('sections-kit: emitted registry type-checks clean');
  fs.rmSync(SCRATCH, { recursive: true, force: true });
} catch (error) {
  const output = `${error.stdout ?? ''}${error.stderr ?? ''}`
    .split('\n')
    .filter((line) => line && !line.startsWith('npm '))
    .join('\n');
  console.error('sections-kit: emitted registry does not type-check\n');
  console.error(output);
  console.error(`\nscratch project kept at ${path.relative(ROOT, SCRATCH)} for inspection`);
  process.exit(1);
}

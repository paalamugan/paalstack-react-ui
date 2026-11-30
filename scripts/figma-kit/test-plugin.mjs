#!/usr/bin/env node
/**
 * Runs the generated plugin/code.js against a mock of the Figma Variables API.
 *
 * It cannot prove Figma accepts the call — only a real Figma run does that — but
 * it does prove the logic: collections created once, no duplicates on re-run,
 * both mode shapes (paid: one collection with Light/Dark; Starter: two
 * single-mode collections), every token written, dark values only where they
 * differ.
 *
 *   node scripts/figma-kit/test-plugin.mjs
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const CODE = readFileSync(join(HERE, 'plugin/code.js'), 'utf8');

// Expectations come from the generator's own output, so a token edit never
// leaves a stale number in this test.
const TOKENS = JSON.parse(readFileSync(join(HERE, 'tokens.generated.json'), 'utf8')).tokens;
const TOTAL = TOKENS.length;
const COLOURS = TOKENS.filter((t) => t.type === 'COLOR').length;
const DIFFERING = TOKENS.filter((t) => t.type === 'COLOR' && t.light !== t.dark).length;

let seq = 0;
const nextId = () => `id${++seq}`;

function makeMock({ modesAllowed }) {
  const collections = [];
  const variables = [];
  const log = [];
  let done;
  const finished = new Promise((r) => (done = r));

  const figma = {
    notify: (msg) => log.push(msg),
    closePlugin: () => done(),
    variables: {
      createVariableCollection(name) {
        const col = {
          id: nextId(),
          name,
          modes: [{ modeId: nextId(), name: 'Mode 1' }],
          renameMode(modeId, newName) {
            const m = this.modes.find((x) => x.modeId === modeId);
            if (!m) throw new Error(`renameMode: no mode ${modeId}`);
            m.name = newName;
          },
          addMode(name) {
            if (!modesAllowed) throw new Error('addMode not allowed on this plan');
            if (this.modes.length >= 2) throw new Error('mode cap');
            const m = { modeId: nextId(), name };
            this.modes.push(m);
            return m.modeId;
          },
          remove() {
            const i = collections.indexOf(this);
            if (i >= 0) collections.splice(i, 1);
          },
        };
        collections.push(col);
        return col;
      },
      createVariable(name, collection, type) {
        const v = {
          id: nextId(),
          name,
          resolvedType: type,
          variableCollectionId: collection.id,
          values: {},
          description: '',
          scopes: [],
          setValueForMode(modeId, value) {
            if (!collectionIdValid(v.variableCollectionId)) throw new Error('bad collection');
            if (type === 'COLOR') {
              for (const k of ['r', 'g', 'b', 'a']) {
                if (typeof value[k] !== 'number' || value[k] < 0 || value[k] > 1) {
                  throw new Error(`bad colour channel ${k}=${value[k]} on ${name}`);
                }
              }
            }
            if (type === 'FLOAT' && typeof value !== 'number') throw new Error(`bad FLOAT on ${name}`);
            if (type === 'STRING' && typeof value !== 'string') throw new Error(`bad STRING on ${name}`);
            v.values[modeId] = value;
          },
        };
        variables.push(v);
        return v;
      },
      getLocalVariableCollectionsAsync: () => Promise.resolve(collections),
      getLocalVariablesAsync: () => Promise.resolve(variables),
      // Legacy sync fallbacks the plugin feature-detects around.
      getLocalVariableCollections: () => collections,
      getLocalVariables: () => variables,
    },
  };

  const collectionIdValid = (id) => collections.some((c) => c.id === id);

  return { figma, collections, variables, log, finished };
}

async function run(mock) {
  // eslint-disable-next-line no-new-func
  const plugin = new Function('figma', CODE);
  plugin(mock.figma);
  await mock.finished;
}

function check(label, cond, detail = '') {
  const ok = !!cond;
  console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? ` — ${detail}` : ''}`);
  return ok;
}

async function main() {
  const results = [];

  // 1. Paid plan: one collection, two modes, every token written twice.
  {
    const mock = makeMock({ modesAllowed: true });
    await run(mock);
    const col = mock.collections[0];
    console.log('\npaid plan (variable modes available)');
    results.push(check('exactly one collection', mock.collections.length === 1, mock.collections.map((c) => c.name).join(', ')));
    results.push(check('two modes named Light and Dark', col.modes.length === 2 && col.modes[0].name === 'Light' && col.modes[1].name === 'Dark'));
    results.push(check(`${TOTAL} variables created`, mock.variables.length === TOTAL, `got ${mock.variables.length}`));
    results.push(
      check(
        `${COLOURS} colour variables`,
        mock.variables.filter((v) => v.resolvedType === 'COLOR').length === COLOURS,
        `got ${mock.variables.filter((v) => v.resolvedType === 'COLOR').length}`
      )
    );
    results.push(
      check(
        'every variable has a value in both modes',
        mock.variables.every((v) => Object.keys(v.values).length === 2),
        `missing: ${mock.variables.filter((v) => Object.keys(v.values).length !== 2).map((v) => v.name).join(', ') || 'none'}`
      )
    );
    results.push(check('descriptions carry the css var name', mock.variables.every((v) => /^--/.test(v.description))));
    results.push(check('notify fired once', mock.log.length === 1, mock.log[0]));

    // 2. Idempotency: running again must not duplicate anything.
    await run(mock);
    console.log('\nre-run (idempotency)');
    results.push(check('still one collection', mock.collections.length === 1));
    results.push(check(`still ${TOTAL} variables`, mock.variables.length === TOTAL, `got ${mock.variables.length}`));
  }

  // 3. Starter plan: addMode throws, so two single-mode collections.
  {
    const mock = makeMock({ modesAllowed: false });
    await run(mock);
    console.log('\nstarter plan (one mode per collection)');
    const names = mock.collections.map((c) => c.name);
    results.push(check('two collections', mock.collections.length === 2, names.join(' + ')));
    const light = mock.collections.find((c) => c.name === 'PaalStack Design Kit');
    const dark = mock.collections.find((c) => c.name === 'PaalStack Design Kit (Dark)');
    results.push(
      check(
        `light collection has all ${TOTAL} variables`,
        mock.variables.filter((v) => v.variableCollectionId === light.id).length === TOTAL
      )
    );
    results.push(
      check(
        `dark collection holds only the ${DIFFERING} colours that differ`,
        mock.variables.filter((v) => v.variableCollectionId === dark.id).length === DIFFERING,
        `got ${mock.variables.filter((v) => v.variableCollectionId === dark.id).length}`
      )
    );
    results.push(check('the throwaway collection was cleaned up', mock.collections.length === 2));

    await run(mock);
    results.push(check('re-run adds no collections', mock.collections.length === 2));
    results.push(check('re-run adds no variables', mock.variables.length === TOTAL + DIFFERING, `got ${mock.variables.length}`));
  }

  const failed = results.filter((r) => !r).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  return failed === 0 ? 0 : 1;
}

process.exit(await main());

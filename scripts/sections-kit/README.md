# sections-kit

Turns the six sections in `packages/sections` into a shadcn registry.

The sections are authored once, in `packages/sections/src`, where they are
type-checked, linted, tested and rendered in Storybook like the rest of the
repository. This folder is the second half: it emits what a client installs.

## Commands

    pnpm sections:build     regenerate registry/registry.json and registry/r/*.json
    pnpm sections:check     validate only, write nothing
    pnpm sections:verify    materialise the emitted items and type-check them

CI runs build, then `git diff --exit-code -- registry` so a source edit without a
regeneration fails the build, then verify.

## The three gates

`generate.mjs` refuses to write an item while any of these is false:

1. Every colour class names a token defined in `packages/ui/src/styles/theme.css`.
   `bg-brand-500` fails with `no --color-brand-500`. This is what stops a section
   drifting away from the AA-gated palette.
2. No raw colour literal appears in a section. A hex value or `oklch(` call fails
   the run, so the only colours in the kit come from tokens.
3. Every name imported from `@/components`, `@/layouts` or `@/shared` is exported
   by `@paalstack/react-ui`. The check walks the ui barrel through the package
   barrels, so it catches a part that exists in a file but never reached the
   public API.

Each gate was tested by breaking it on purpose: a non-token class, a hex literal
and an invented export each produced exit 1 with the file and the reason.

## What an item looks like

    registry/r/hero.json            one item: name, type, title, dependencies, files
    registry/r/faq.json             ...
    registry/registry.json          the index, with the file list but no content

Every item is `registry:block`, depends on `@paalstack/react-ui`, and carries its
files inline so the install is a copy, not a fetch chain. Relative imports inside
`packages/sections` are inlined next to the section, which is why `hero` ships two
files: the section and the shared `section.tsx` shell it uses.

`meta.checksum` is a sha256 prefix over the file contents. No timestamps, so two
runs on the same sources produce byte-identical output.

## Adding a section

1. Put it in `packages/sections/src/<Name>/<Name>.tsx` and export it from the
   local `index.ts`.
2. Add a story and a test. The test should assert what a reader would notice, not
   a snapshot.
3. Add an entry to `packages/sections/sections.manifest.json`: `dir`, `name`,
   `title`, `description`.
4. `pnpm sections:build && pnpm sections:verify`.

## Serving it

The registry is static JSON. Point any host at the `registry/` folder and the
install command is:

    npx shadcn@latest add https://<host>/r/pricing.json

Nothing in the items references this repository, so the folder can be published
from a CDN, a Next.js `public/` directory, or the PaalStack site.

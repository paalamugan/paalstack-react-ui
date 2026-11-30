---
name: paalstack-react-ui
description: "Use @paalstack/react-ui in projects: APIs, setup, build."
version: 0.2.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [PaalStack, React, UI, Component-Library, shadcn, Tailwind]
---

# PaalStack React UI — package knowledge + build procedures

Knowledge for any agent working in a project that consumes `@paalstack/react-ui`
or in the `paalstack-react-ui` monorepo itself. Load this BEFORE writing code
that imports the library, adding components to it, or building/publishing it.

## When to Use

- Working in any project that installs `@paalstack/react-ui` — check imports,
  available components, props API, and setup requirements here first.
- Adding components or stories to the `paalstack-react-ui` monorepo.
- Building or releasing the packages (batched build, changesets).
- Debugging why a component renders unstyled (missing utilities) or why a
  build hangs.
- Don't use for: generic React/Tailwind questions unrelated to this library.

## Files in this skill

- `references/component-inventory.md` — all 77 component directories and 452
  exported names: every part, the props each one accepts (required first),
  variants and data-slot values. **Read this before writing UI code** instead of
  guessing a prop name.
- `references/hooks-inventory.md` — 77 hooks with the signature copied from the
  source, their parameters and return types.
- `references/icons-inventory.md` — 31 icon namespaces, 50,389 icons, the
  react-icons set behind each one, and the import path for a consumer project.
- `scripts/build-batched.sh` — memory-safe batched build (copy of the
  monorepo's canonical script; set `PAALSTACK_REACT_UI_DIR` if running
  outside the monorepo).

All three references are generated from source by `pnpm skills:references`
(`scripts/generate-skill-references.mjs`). Do not hand-edit them: CI regenerates
and fails when a committed reference no longer matches the code.

## Package map

| Package | npm name | What it is |
|---|---|---|
| packages/ui | `@paalstack/react-ui` | The all-in-one consumer bundle (components + layouts + providers + hooks + icons + styles). **Install this one.** |
| packages/components | `@paalstack/react-components` | Components only (no styles). ui re-exports it. |
| packages/layouts | — | Box, Stack, Text, Heading, Typography primitives |
| packages/providers | — | ThemeProvider, NextThemeProvider, FormatIntlProvider, ToastProvider (sonner) |
| packages/shared | — | `cn`, `Slot`, constants, types |
| packages/hooks | `@paalstack/react-hooks` | 77 hooks across 72 directories (useMediaQuery, useControllable, ...) |
| packages/icons | `@paalstack/react-icons` | 31 react-icons sets as subpaths (`@paalstack/react-icons/lu`, `.../rx`), `@/icons/lu` inside the monorepo |
| packages/sections | — (private) | six page sections emitted as a shadcn registry, not published |

Stack: React 18+, Base UI primitives (`@base-ui/react/*`), Tailwind CSS v4,
class-variance-authority, react-hook-form. shadcn/ui parity: every shadcn
component has an equivalent here, plus 20+ extras (ButtonGroup, DatePicker,
FileUpload, MultiSelect, NumberInput, ...). `Form` ships the full shadcn field
set (`FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`,
`FormMessage`, `useFormField`) alongside the props API, and `PopoverAnchor`
makes any element the reference point for a popover the way Radix's Anchor does.

## Install & setup in a consumer project

```bash
pnpm add @paalstack/react-ui
```

```tsx
// styles (pick ONE):
import '@paalstack/react-ui/all.css';               // single-import: tokens + theme + utilities + toast + fonts
// import '@paalstack/react-ui/styles.css';        // legacy: compiled bundle of everything (avoid on Next.js / Turbopack)
// import '@paalstack/react-ui/styles-scoped.css'; // utilities scoped under .app
```

For fine-grained cascade control, import the pieces individually:

```css
@import '@paalstack/react-ui/base.css';      /* token contract + house rules */
@import '@paalstack/react-ui/utilities.css'; /* custom Tailwind utilities + keyframes */
@import '@paalstack/react-ui/toast.css';     /* sonner toast positioning */
@import '@paalstack/react-ui/theme.css';     /* @custom-variant dark + @theme inline */
```

```tsx
import { ThemeProvider, Button, Dialog } from '@paalstack/react-ui';

export default function Root({ children }) {
  return <ThemeProvider>{children}</ThemeProvider>; // includes ToastProvider
}
```

## THE two-API convention (critical)

Every component exposes BOTH:

1. **Props API** (user's strong preference — use by default): one top-level
   component with declarative props.
2. **Composition API**: Root/Trigger/Content-style sub-components for full
   control.

```tsx
// Props API — default choice
<Dialog trigger={<Button>Open</Button>} header={{ title: 'Confirm' }}
        footer={{ primaryAction: <Button>OK</Button> }}>
  Body content
</Dialog>

// Composition API — when you need custom structure
<DialogRoot open={open} onOpenChange={setOpen}>
  <DialogTrigger render={<Button>Open</Button>} />
  <DialogContent>...</DialogContent>
</DialogRoot>
```

Data-driven components take declarative props instead of children:
Accordion/Tabs/Carousel/Combobox/ToggleGroup take `items`; Select/MultiSelect/
CheckboxGroup/RadioGroup take `options`; Menubar takes `menus`;
NavigationMenu takes `items`; Form takes `fields`; ContextMenu/DropdownMenu
take `entries`; Questionnaire takes `questions`; MessageScroller has
`MessageScrollerChat` taking `messages`.

## `Form` — the native submit is a POST (do not remove the `method` attribute)

`<Form>` renders a real `<form method="post">`. The `method` prop defaults to
`'post'`; pass `method="get"` only if you actually want a native GET submit.

Why it matters: the browser only runs React's `onSubmit` once the form is
hydrated. A submit in the window between the server-rendered HTML and
hydration falls through to the browser's own submit, and a `<form>` with no
`method` attribute is a GET — so every field value is appended to the URL. On a
sign-in form that is the password: address bar, browser history, proxy access
log, and the `Referer` header of the next navigation. `post` keeps those values
in the request body.

Do not "simplify" the `<form>` by dropping `method={method}` — the test in
`packages/components/src/Form/Form.test.tsx` guards it, and it is the only
thing standing between a fast click and a password in a URL.

## Colour: three roles per family, and never a raw value

| token | role |
|---|---|
| `--<name>` + `--<name>-foreground` | strong fill, and the text that sits on it |
| `--<name>-soft` | a tinted **surface** |
| `--<name>-soft-fg` | the **text** that goes on that tint |

A soft panel is `bg-primary-soft/30 text-primary-soft-fg`, never
`bg-primary-soft text-primary`: `--primary` has to stay mid-dark to carry white
button text, so on a tint it reads about 2.8:1. `-soft-fg` exists for exactly
that reason and is solved per mode.

Sections and components use palette tokens only. Never a hex value, `rgb()` or
`oklch()` in a class. The palette is gated: `pnpm figma:tokens` measures 35
text-on-surface pairs and exits non-zero when one drops below 4.5:1, dark text on
the muted band included. A layout can still create a pairing nobody declared, so
if a section puts muted text on a tinted surface, measure it in the browser
rather than assuming.

## Component conventions (when editing the library)

- `cn` from `@/shared/lib`; `Slot` from `@/shared/utils`
- Icons: `import { LuX as XIcon } from '@/icons/lu'` (react-icons/lu naming)
- Every element gets `data-slot="..."` AND `data-qa="..."` attributes
- Base UI primitives use the `render` prop (NOT Radix `asChild`)
- JSDoc `@example` blocks for BOTH APIs on every component
- File layout: `src/<Name>/<Name>.tsx` + `index.ts` (+ `<Name>.stories.tsx`)
- Barrel: add `export * from './<Name>';` to packages/components/src/index.ts
  (alphabetical order)

## Build — CRITICAL: never run monolithic pnpm build

`pnpm build` in packages/components (~200 entries + DTS) spikes ~2GB memory
and hangs the machine. Use the batched build:

```bash
cd <repo-root>

# @paalstack/react-components (the heavy one — ~200 entries)
bash packages/components/build-batched.sh            # full batched build
bash packages/components/build-batched.sh --resume   # resume interrupted run
# or: pnpm --filter @paalstack/react-components build:batched

# @paalstack/react-ui (2 entries, but full-graph DTS pass)
bash packages/ui/build-batched.sh                    # full batched build
bash packages/ui/build-batched.sh --resume           # resume interrupted run
# or: pnpm --filter @paalstack/react-ui build:batched
```

- 199 entries → 7 batches of 30, one fresh tsup process per batch, then one
  DTS pass. Resumable via stamps in node_modules/.cache/tsup-batches.
- Takes ~25 min total. Run it in the background (terminal background=true);
  never poll in a tight loop.
- Batch logs: /tmp/tsup-batch-N.log (components) or /tmp/tsup-ui-batch-N.log (ui);
  DTS logs: /tmp/tsup-dts.log or /tmp/tsup-ui-dts.log.
- packages/ui builds fine normally (2 source files + CSS) but its DTS pass
  takes ~20 min because it type-checks the whole component graph. Its batch
  script also replicates the main `tsup.config.ts`'s CSS `onSuccess()` step
  at the end (copies `theme.css`, `base.css`, `utilities.css`, `toast.css`,
  `fonts.css`, `all.css` + PostCSS-builds `index.app.css` + copies `fonts/`).

Type-check only (no bundle): `npx tsc --noEmit -p packages/components/tsconfig.json`
(~10 min — background it too).

## Adding a component to the library

1. Fetch the shadcn source:
   `https://ui.shadcn.com/r/styles/new-york-v4/<name>.json` (files[].content).
   New components may exist on the docs site before the registry JSON — check
   both https://ui.shadcn.com/docs/components and the raw GitHub repo
   (apps/v4/registry/bases/radix/ui/<name>.tsx).
2. Port to paalstack conventions (see above). Keep shadcn's visual classes;
   swap Radix→Base UI, lucide→`@/icons/lu`, add data-qa.
3. Export from packages/components/src/index.ts (alphabetical).
4. Verify: tsc --noEmit (background), eslint --fix, prettier --write.
5. Add Storybook stories: `<Name>/<Name>.stories.tsx`,
   `title: 'Components/<Name>'`, `tags: ['autodocs']`, render functions.
6. If it uses custom Tailwind utilities (shimmer, scroll-fade, scrollbar-*),
   add them to packages/ui/src/styles/utilities.css — otherwise they silently
   render broken in consumer projects.
7. If it introduces a new npm dependency, add it to BOTH packages/components/
   package.json AND packages/ui/package.json (ui bundles the components).
8. Add a changeset (minor for new components) covering BOTH packages.

## Section kit — six page sections as a shadcn registry

`packages/sections` holds Hero, FeatureBento, Pricing, Testimonials, Faq and
Footer, authored on library primitives. They are not published to npm; the
registry is the deliverable:

```bash
npx shadcn@latest add https://<host>/r/pricing.json
```

Installable items live in `registry/r/*.json`, indexed by `registry/registry.json`.
Each item is a `registry:block` depending on `@paalstack/react-ui`, with its files
inlined so an install is a copy. Regenerate with `pnpm sections:build`, check with
`pnpm sections:check`, and type-check the emitted files with `pnpm sections:verify`.
CI regenerates and fails when the committed registry drifts from the sources.

## Keeping the references current

```bash
pnpm skills:references          # regenerate the three inventories from source
pnpm skills:references --check  # exit 1 when a committed reference is stale
pnpm skills:sync                # copy the skill into the packages that ship it
pnpm lint:skills                # verify the per-package copies match
```

Run all four after adding or changing a component, a hook or an icon set. The
generator reports what it found, so a new component that never reached the barrel
is visible as an inventory entry with no props rather than as a silent gap.

## Releasing

Changesets configured (changelog-github). Merge to main → changesets action
opens a version PR → merge it to publish. `prepublishOnly` runs the batched
build.

The skill itself ships inside the npm tarballs (ui: SKILL.md + references +
scripts + README; hooks/icons: SKILL.md + reference) and a `paalstack-skill`
bin entry installs it into agents (`npx paalstack-skill`) in consumer
projects. Update the skill in the same PR as component changes — it is
versioned with the library.

## Pitfalls

- Monolithic build hangs — batched script only (see above).
- `tsc --noEmit` is slow (~10 min): background it; avoid tight polling.
- Custom utilities used by components MUST exist in ui's utilities.css or
  consumers get silently broken rendering.
- New runtime deps used by components must be declared in ui/package.json
  too — ui bundles the component graph.
- Storybook stories: `title: 'Components/<Name>'`, `tags: ['autodocs']`,
  import siblings via relative paths, icons via `@/icons/lu`.
- The `Direction` component vs FileUpload's direction type: FileUpload's type
  is `FileUploadDirection` (renamed to avoid a barrel collision with the
  `Direction` component).
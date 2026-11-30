# @paalstack/react-sections

Six page sections built on `@paalstack/react-ui` primitives, kept in one place so
they can be authored properly and still ship as copy-paste blocks.

Private on purpose. Nothing here is published to npm: `scripts/sections-kit`
emits the same code as a shadcn registry, and that registry is the product.

## The sections

| section | registry name | what it is |
|---|---|---|
| `Hero` | `hero` | centred headline, two actions, trusted-by line |
| `FeatureBento` | `features-bento` | three-column grid, one tile spanning two |
| `Pricing` | `pricing` | three tiers, one highlighted |
| `Testimonials` | `testimonials` | quote cards with rating and role |
| `Faq` | `faq` | questions left, single-open accordion right |
| `Footer` | `footer` | brand, three link columns, email capture |

## Why they live in the monorepo

A section is only worth shipping if it compiles, lints, passes a test and renders
in both themes. Keeping them here means `pnpm type-check`, `pnpm lint`, `pnpm test`
and Storybook cover them for free. The generator then rewrites the internal
aliases to `@paalstack/react-ui` and inlines the shared shell, so what a client
installs is the code that passed those gates.

## Props, not hardcoded copy

Every section takes data: `plans`, `features`, `testimonials`, `items`, `columns`.
Copy lives in the story and in the project that installs the section. That keeps
the kit reusable across clients, and it means the registry item has no marketing
text to go stale.

## Colour rules

Only palette tokens, never a literal. `scripts/sections-kit/generate.mjs` checks
every class against `packages/ui/src/styles/theme.css` and fails the build on a
class that names a colour the palette does not define. See that script's README.

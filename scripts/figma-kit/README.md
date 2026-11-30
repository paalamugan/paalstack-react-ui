# Figma design kit, generated from the code

The library is the source of truth. This folder turns its real tokens into a
Figma variable set, so the design file cannot drift from `base.css` by hand.

```
packages/ui/src/styles/base.css     light + dark values
packages/ui/src/styles/theme.css    radius scale, spacing, breakpoints, fonts
        |
        +-- tokens.generated.json   every token, both modes, hex, contrast ratios
        +-- plugin/                 local Figma plugin that builds the collections
        +-- tokens-preview.html     swatch sheet + contrast table, open in a browser
```

## Run it

```bash
pnpm figma:tokens          # regenerate everything, prints the token table and the QA report
pnpm figma:tokens:test     # run the generated plugin against a mock of the Figma API
node scripts/figma-kit/generate.mjs --quiet   # summary only
```

Regenerate after any change to `base.css` or `theme.css`. Commit the output with
the change, so a token edit and its Figma values land in one diff.

## Load it into Figma

1. Open Figma desktop (the browser cannot import a local plugin).
2. Plugins, Development, Import plugin from manifest. Pick
   `scripts/figma-kit/plugin/manifest.json`.
3. Open the file the kit should live in, then Plugins, Development,
   PaalStack Design Kit.
4. The plugin reports what it did. Re-running updates values in place and never
   duplicates, so it is safe to run after every token change.

On a paid plan it builds one collection, `PaalStack Design Kit`, with `Light`
and `Dark` modes. On Starter, where a collection has exactly one mode, it falls
back to two collections, `PaalStack Design Kit` and `PaalStack Design Kit
(Dark)`, the second holding only the colours that change. Bind the light one for
light frames and the dark one for dark frames. When the team moves to
Professional, delete those two collections first, then re-run: the plugin will
build the single collection with real modes.

## What is carried, and what is not

Carried: 52 colour tokens, the radius scale, the spacing values, the five
breakpoints, and the font stacks. Figma gets unrounded colour floats, so the
swatches match what the browser paints, not an 8-bit copy of it.

Not carried: shadows. A Figma variable cannot hold a `box-shadow`, so the eight
presets in `theme.css` are listed in the report for hand-built effect styles.
`--shadow-color` does come across, since it is a colour.

## The QA gate

`generate.mjs` exits 1 when a text-on-surface pair that must reach 4.5:1 does
not. That gate is deliberate: it is the same rule the library's own AA tests
enforce, and it runs before the design file can quietly disagree with the code.
Muted text on a tint is measured and reported but not gated, because that
combination is accepted and handled by stepping the text up to `foreground`.

Current state of the tokens, from the last run:

- 70 variables, 52 of them colour. 40 colours differ between light and dark.
- 18 of 26 gated pairs pass.

Failing in both modes: `--destructive-foreground` on `--destructive` (3.92 and
3.07), `--success-foreground` on `--success` (3.10 and 2.41), and the same pair
through the `--danger` alias.

Failing in dark only: `--info-foreground` on `--info` (2.85),
`--warning-foreground` on `--warning` (2.01), `--sidebar-primary-foreground` on
`--sidebar-primary` (1.72).

Two of these look like token bugs rather than judgement calls, because the dark
value is a copy of the light one:

- `--primary-soft` is `oklch(0.872 0.061 274.066)` in both themes, so `foreground`
  on it reads at 1.42:1 in dark. Every other `-soft` token darkens.
- `--tertiary-soft` is `oklch(0.894 0.055 293.282)` in both themes, 1.33:1 in
  dark.

Fixing those two is a `base.css` change, not a kit change. Until they are fixed
the kit will faithfully reproduce them, which is the point of generating it
instead of drawing it.

## Colour conversion

`oklch()` is converted with the CSS Color 4 OKLab matrices and clamped into
sRGB. Eight tokens sit outside sRGB and are clamped; the report prints the
overflow per token. Values were checked against Chrome's own rendering of the
same strings, 104 light and dark values, all within one 8-bit step, and Figma
receives the unrounded float so the difference never reaches the design file.

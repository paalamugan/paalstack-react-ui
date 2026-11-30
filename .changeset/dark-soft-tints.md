---
'@paalstack/react-ui': minor
---

make every status text-on-surface pair pass AA

- dark: `--primary-soft` and `--tertiary-soft` were copies of their light values, so
  a tinted surface in dark mode was a pale panel reading 1.42:1 and 1.33:1. Both now
  follow the `-soft` family at `oklch(0.26 _)`.
- `--destructive`, `--success` and `--info` sit at the lightest lightness that still
  carries white text at 4.5:1 in both modes. White on the old fills read 3.92, 3.10
  and 4.23 in light, and 3.07, 2.41 and 2.85 in dark.
- `--warning` keeps its amber and flips its text instead: `--warning-foreground` is
  dark in dark mode too, where white on `#fba100` read 2.01:1.
- dark: `--sidebar-primary-foreground` is dark, because `--sidebar-primary` is a
  light blue and near-white text on it read 1.72:1.
- new `-soft-fg` tokens for primary, secondary, tertiary, info, success, warning and
  danger. A `-soft` surface and the strong token it derives from cannot serve as both
  fill and text, so the tints get their own readable text. `Alert` uses them for its
  soft variants, which takes those alerts from 2.3 to 3.9:1 up to 5.0:1 or better in
  both modes.

Colour changes are visible on badges, buttons, sidebar items and soft alerts. No API
changed, no component prop changed.

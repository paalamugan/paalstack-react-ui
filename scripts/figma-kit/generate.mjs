#!/usr/bin/env node
/**
 * PaalStack Design Kit — token generator.
 *
 * Reads the library's real token sources and emits Figma-ready artifacts:
 *
 *   packages/ui/src/styles/base.css    (light + dark values, the truth)
 *   packages/ui/src/styles/theme.css   (@theme inline: radius scale, spacing,
 *                                       breakpoints, font stacks)
 *        |
 *        +--> tokens.generated.json   machine-readable, both modes, hex + raw + contrast
 *        +--> plugin/manifest.json    local Figma plugin (Import plugin from manifest)
 *        +--> plugin/code.js          builds the variable collections in Figma
 *        +--> tokens-preview.html     visual + contrast sheet, open in any browser
 *
 * Usage:
 *   node scripts/figma-kit/generate.mjs            full run
 *   node scripts/figma-kit/generate.mjs --quiet    summary only
 *
 * Exit codes: 0 ok, 1 an AA pair that must pass dropped below 4.5.
 *
 * Notes that matter:
 * - Figma variables hold sRGB, not oklch. Every value is converted with the CSS
 *   Color 4 OKLab matrices and gamut-clipped; clipping is measured and reported,
 *   never silent.
 * - Figma variables cannot represent box-shadow, so shadow presets are listed
 *   for hand-built effect styles rather than faked as numbers.
 * - Starter plan allows one mode per collection, so the plugin tries Light/Dark
 *   modes first and falls back to two single-mode collections.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '../..');
const BASE_CSS = join(REPO, 'packages/ui/src/styles/base.css');
const THEME_CSS = join(REPO, 'packages/ui/src/styles/theme.css');
const OUT_JSON = join(HERE, 'tokens.generated.json');
const OUT_PLUGIN = join(HERE, 'plugin');
const OUT_PREVIEW = join(HERE, 'tokens-preview.html');

const QUIET = process.argv.includes('--quiet');
const REM_PX = 16;

/* ------------------------------------------------------------------ parsing */

/** Collect every `--name: value;` declaration inside the given selector blocks. */
function collectBlockVars(css, selector) {
  const out = new Map();
  const re = new RegExp(`(^|[,}\\s])${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{`, 'g');
  let m;
  while ((m = re.exec(css))) {
    const start = m.index + m[0].length;
    let depth = 1;
    let i = start;
    while (i < css.length && depth > 0) {
      const ch = css[i];
      if (ch === '{') depth++;
      else if (ch === '}') depth--;
      i++;
    }
    const body = css.slice(start, i - 1);
    const declRe = /--([a-zA-Z0-9-]+)\s*:\s*([^;]+);/g;
    let d;
    while ((d = declRe.exec(body))) out.set(d[1], d[2].trim());
  }
  return out;
}

/** `@theme inline { ... }` declarations. */
function collectThemeVars(css) {
  const out = new Map();
  const idx = css.indexOf('@theme inline');
  if (idx === -1) return out;
  const start = css.indexOf('{', idx) + 1;
  let depth = 1;
  let i = start;
  while (i < css.length && depth > 0) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') depth--;
    i++;
  }
  const body = css.slice(start, i - 1);
  const declRe = /--([a-zA-Z0-9-]+)\s*:\s*([^;]+);/g;
  let d;
  while ((d = declRe.exec(body))) out.set(d[1], d[2].trim());
  return out;
}

/* -------------------------------------------------------------------- color */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

function parseAlpha(raw, pct) {
  if (raw == null) return 1;
  const n = parseFloat(raw);
  return pct ? n / 100 : n;
}

/** Returns { space: 'oklch', l, c, h, alpha } or { space: 'rgb', r, g, b, alpha } (0-255 sRGB). */
function parseColor(value) {
  const v = value.trim();

  const hex = v.match(/^#([0-9a-fA-F]{3,8})$/);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    return {
      space: 'rgb',
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
      alpha: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1,
    };
  }

  const ok = v.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*(?:\/\s*([\d.]+)(%?))?\s*\)$/i);
  if (ok) {
    const lRaw = parseFloat(ok[1]);
    return {
      space: 'oklch',
      l: ok[2] ? lRaw / 100 : lRaw,
      c: parseFloat(ok[3]),
      h: parseFloat(ok[4]),
      alpha: parseAlpha(ok[5], ok[6]),
    };
  }

  const rgb = v.match(/^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*(?:[,/]\s*([\d.]+)(%?))?\s*\)$/i);
  if (rgb) {
    return {
      space: 'rgb',
      r: parseFloat(rgb[1]),
      g: parseFloat(rgb[2]),
      b: parseFloat(rgb[3]),
      alpha: parseAlpha(rgb[4], rgb[5]),
    };
  }

  return null;
}

/** OKLCH -> linear sRGB (CSS Color 4 matrices). Returns { r, g, b, clipDelta }. */
function oklchToLinear(l, c, h) {
  const hRad = (h * Math.PI) / 180;
  const a = c * Math.cos(hRad);
  const b = c * Math.sin(hRad);

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;

  const L = l_ * l_ * l_;
  const M = m_ * m_ * m_;
  const S = s_ * s_ * s_;

  const r = 4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S;
  const g = -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S;
  const bl = -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S;

  const delta = Math.max(0, -r, r - 1, -g, g - 1, -bl, bl - 1);
  return { r: clamp01(r), g: clamp01(g), b: clamp01(bl), clipDelta: delta };
}

const encodeGamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
const hex2 = (n) => Math.round(clamp01(encodeGamma(n)) * 255).toString(16).padStart(2, '0');

/** Normalised token colour: { hex, alpha, linear, clipDelta, figma }. */
function toColor(value) {
  const parsed = parseColor(value);
  if (!parsed) return null;

  if (parsed.space === 'oklch') {
    const conv = oklchToLinear(parsed.l, parsed.c, parsed.h);
    const [R, G, B] = [conv.r, conv.g, conv.b];
    // Hex is for display only (8-bit). Figma gets the unrounded gamma-encoded
    // floats so the swatch matches what the browser paints, not a rounded copy.
    const eR = clamp01(encodeGamma(R));
    const eG = clamp01(encodeGamma(G));
    const eB = clamp01(encodeGamma(B));
    return {
      hex: `#${hex2(R)}${hex2(G)}${hex2(B)}${parsed.alpha < 1 ? Math.round(parsed.alpha * 255).toString(16).padStart(2, '0') : ''}`,
      alpha: parsed.alpha,
      linear: { r: R, g: G, b: B },
      clipDelta: conv.clipDelta,
      figma: { r: eR, g: eG, b: eB, a: parsed.alpha },
    };
  }

  const lin = (n) => {
    const s = n / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const R = parsed.r / 255;
  const G = parsed.g / 255;
  const B = parsed.b / 255;
  const byte = (n) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, '0');
  const aHex = parsed.alpha < 1 ? Math.round(parsed.alpha * 255).toString(16).padStart(2, '0') : '';
  return {
    hex: `#${byte(parsed.r)}${byte(parsed.g)}${byte(parsed.b)}${aHex}`,
    alpha: parsed.alpha,
    linear: { r: lin(R), g: lin(G), b: lin(B) },
    clipDelta: 0,
    figma: { r: R, g: G, b: B, a: parsed.alpha },
  };
}

/** WCAG 2.x contrast. Composites a translucent foreground over an opaque backdrop first. */
function contrast(fg, bg) {
  const f = {
    r: fg.linear.r * fg.alpha + bg.linear.r * (1 - fg.alpha),
    g: fg.linear.g * fg.alpha + bg.linear.g * (1 - fg.alpha),
    b: fg.linear.b * fg.alpha + bg.linear.b * (1 - fg.alpha),
  };
  const lum = (x) => 0.2126 * x.r + 0.7152 * x.g + 0.0722 * x.b;
  const l1 = lum(f);
  const l2 = lum(bg.linear);
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

/* ---------------------------------------------------------------- dimensions */

const DIM = /^-?\d*\.?\d+(px|rem)?$/;

function toPx(value, vars) {
  const v = value.trim();
  if (DIM.test(v)) {
    if (v.endsWith('rem')) return parseFloat(v) * REM_PX;
    if (v.endsWith('px')) return parseFloat(v);
    return parseFloat(v);
  }
  const bare = v.match(/^var\(--([a-zA-Z0-9-]+)\)$/);
  if (bare) {
    const base = vars.get(bare[1]);
    return base ? toPx(base, vars) : null;
  }
  const calc = v.match(/^calc\(\s*var\(--([a-z0-9-]+)\)\s*([+-])\s*([\d.]+)(px|rem)\s*\)$/i);
  if (calc) {
    const base = vars.get(calc[1]);
    const basePx = base ? toPx(base, vars) : null;
    if (basePx == null) return null;
    const delta = parseFloat(calc[3]) * (calc[4] === 'rem' ? REM_PX : 1);
    return calc[2] === '+' ? basePx + delta : basePx - delta;
  }
  return null;
}

/* ------------------------------------------------------------------- tokens */

function buildTokens() {
  const base = readFileSync(BASE_CSS, 'utf8');
  const theme = readFileSync(THEME_CSS, 'utf8');

  const lightRaw = collectBlockVars(base, ':root');
  const darkRaw = collectBlockVars(base, '.dark');

  const resolveVar = (name, map, seen = new Set()) => {
    if (seen.has(name)) return { value: null, alias: null };
    seen.add(name);
    const raw = map.get(name);
    if (raw == null) return { value: null, alias: null };
    const ref = raw.match(/^var\(--([a-zA-Z0-9-]+)\)$/);
    if (ref) {
      const inner = resolveVar(ref[1], map, seen);
      return { value: inner.value, alias: ref[1] };
    }
    return { value: raw, alias: null };
  };

  const tokens = [];
  const skipped = [];

  for (const name of lightRaw.keys()) {
    const l = resolveVar(name, lightRaw);
    const d = resolveVar(name, darkRaw);
    if (l.value == null) {
      skipped.push({ name: `--${name}`, reason: 'unresolvable alias' });
      continue;
    }

    const lc = toColor(l.value);
    const dc = d.value == null ? null : toColor(d.value);

    if (lc && dc) {
      tokens.push({
        css: name,
        figma: `color/${name}`,
        type: 'COLOR',
        group: 'color',
        scopes: ['ALL_FILLS', 'STROKE_COLOR', 'EFFECT_COLOR'],
        light: lc,
        dark: dc,
        rawLight: l.value,
        rawDark: d.value,
        aliasLight: l.alias,
        source: l.alias ? `base.css (alias of --${l.alias})` : 'base.css',
      });
      continue;
    }

    // Shadow geometry: Figma effects are effect styles, not variables.
    if (/^shadow-/.test(name)) {
      skipped.push({ name: `--${name}`, reason: 'shadow geometry: build as a Figma effect style by hand' });
      continue;
    }

    const px = toPx(l.value, lightRaw);
    if (px != null) {
      const isOpacity = /opacity$/.test(name);
      tokens.push({
        css: name,
        figma: `${isOpacity ? 'opacity' : name === 'radius' ? 'radius' : 'size'}/${name}`,
        type: 'FLOAT',
        group: isOpacity ? 'opacity' : name === 'radius' ? 'radius' : 'size',
        scopes: name === 'radius' ? ['CORNER_RADIUS'] : ['GAP', 'WIDTH_HEIGHT'],
        light: { number: px },
        dark: { number: px },
        rawLight: l.value,
        source: 'base.css',
      });
      continue;
    }

    const stack = l.value.replace(/^var\(--[a-z0-9-]+\s*,\s*/i, '').replace(/\)$/, '').replace(/['"]/g, '');
    if (/^font-/.test(name)) {
      tokens.push({
        css: name,
        figma: `font/${name.replace(/^font-/, '')}`,
        type: 'STRING',
        group: 'font',
        scopes: ['FONT_FAMILY'],
        light: { string: stack },
        dark: { string: stack },
        rawLight: l.value,
        source: 'base.css',
      });
      continue;
    }

    skipped.push({ name: `--${name}`, reason: `not representable as a Figma variable: ${l.value}` });
  }

  // @theme inline scales worth having in the kit.
  const themeVars = collectThemeVars(theme);

  for (const [key, raw] of themeVars) {
    if (/^radius-/.test(key)) {
      const px = toPx(raw, lightRaw);
      if (px == null) {
        skipped.push({ name: `--${key}`, reason: `calc not supported: ${raw}` });
        continue;
      }
      tokens.push({
        css: key,
        figma: `radius/${key}`,
        type: 'FLOAT',
        group: 'radius',
        scopes: ['CORNER_RADIUS'],
        light: { number: px },
        dark: { number: px },
        rawLight: raw,
        source: 'theme.css',
      });
      continue;
    }

    if (key === 'spacing') {
      const px = toPx(raw, lightRaw);
      if (px == null) continue;
      tokens.push({
        css: 'spacing',
        figma: 'spacing/unit',
        type: 'FLOAT',
        group: 'spacing',
        scopes: ['GAP'],
        light: { number: px },
        dark: { number: px },
        rawLight: raw,
        source: 'theme.css',
      });
      continue;
    }

    if (/^spacing-\d+$/.test(key)) {
      const px = toPx(raw, lightRaw);
      if (px == null) continue;
      tokens.push({
        css: key,
        figma: `spacing/${key.replace('spacing-', '')}`,
        type: 'FLOAT',
        group: 'spacing',
        scopes: ['GAP', 'WIDTH_HEIGHT'],
        light: { number: px },
        dark: { number: px },
        rawLight: raw,
        source: 'theme.css',
      });
      continue;
    }

    if (/^breakpoint-/.test(key)) {
      const px = toPx(raw, lightRaw);
      if (px == null) continue;
      tokens.push({
        css: key,
        figma: `breakpoint/${key.replace('breakpoint-', '')}`,
        type: 'FLOAT',
        group: 'breakpoint',
        scopes: ['WIDTH_HEIGHT'],
        light: { number: px },
        dark: { number: px },
        rawLight: raw,
        source: 'theme.css',
      });
      continue;
    }

    if (/^font-(sans|mono|serif)$/.test(key)) {
      const stack = raw.replace(/^var\(--[a-z0-9-]+\s*,\s*/i, '').replace(/\)$/, '').replace(/['"]/g, '');
      tokens.push({
        css: key,
        figma: `font/${key.replace('font-', '')}`,
        type: 'STRING',
        group: 'font',
        scopes: ['FONT_FAMILY'],
        light: { string: stack },
        dark: { string: stack },
        rawLight: raw,
        source: 'theme.css',
      });
      continue;
    }

    if (/^shadow/.test(key)) {
      skipped.push({ name: `--${key}`, reason: 'box-shadow: build as a Figma effect style by hand' });
    }
  }

  const shadowPresets = [...themeVars].filter(([k]) => /^shadow/.test(k)).map(([k]) => `--${k}`);

  return { tokens, skipped, shadowPresets };
}

/* -------------------------------------------------------------- contrast QA */

const MUST_PAIRS = [
  ['foreground', 'background'],
  ['foreground', 'card'],
  ['foreground', 'popover'],
  ['card-foreground', 'card'],
  ['popover-foreground', 'popover'],
  ['primary-foreground', 'primary'],
  ['secondary-foreground', 'secondary'],
  ['tertiary-foreground', 'tertiary'],
  ['accent-foreground', 'accent'],
  ['destructive-foreground', 'destructive'],
  ['danger-foreground', 'danger'],
  ['info-foreground', 'info'],
  ['warning-foreground', 'warning'],
  ['success-foreground', 'success'],
  ['sidebar-foreground', 'sidebar'],
  ['sidebar-accent-foreground', 'sidebar-accent'],
  ['sidebar-primary-foreground', 'sidebar-primary'],
];

/**
 * Text on a translucent tint over a page surface: what Alert's soft variants render.
 * CSS blends alpha in gamma-encoded sRGB, not in linear light, so the mix happens
 * on the encoded values and the result is decoded back for the luminance maths.
 * Verified against Chrome: rgba(27,33,65,.3) over #020817 paints #090f24.
 */
function composite(surface, alpha, backdrop) {
  const mixEncoded = (a, b) => clamp01(encodeGamma(a)) * alpha + clamp01(encodeGamma(b)) * (1 - alpha);
  const decode = (s) => (s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4));
  const srgb = {
    r: mixEncoded(surface.linear.r, backdrop.linear.r),
    g: mixEncoded(surface.linear.g, backdrop.linear.g),
    b: mixEncoded(surface.linear.b, backdrop.linear.b),
  };
  const hex = `#${['r', 'g', 'b']
    .map((k) => Math.round(clamp01(srgb[k]) * 255).toString(16).padStart(2, '0'))
    .join('')}`;
  return { linear: { r: decode(srgb.r), g: decode(srgb.g), b: decode(srgb.b) }, alpha: 1, hex };
}

/**
 * Alert's soft variants, as Alert.tsx actually renders them: text-<variant> on
 * bg-<variant>-soft at 30% (warning uses the tint at full strength). This is the
 * only real consumer of the -soft family, so these are the pairs that matter.
 */
const ALERT_TINTS = [
  ['primary', 'primary-soft-fg', 0.3],
  ['secondary', 'secondary-soft-fg', 0.3],
  ['tertiary', 'tertiary-soft-fg', 0.3],
  ['info', 'info-soft-fg', 0.3],
  ['success', 'success-soft-fg', 0.3],
  ['warning', 'warning-soft-fg', 1],
  ['danger', 'danger-soft-fg', 0.3],
];

function runContrast(tokens) {
  const byCss = new Map(tokens.filter((t) => t.type === 'COLOR').map((t) => [t.css, t]));
  const pairs = [];

  const push = (fg, bg, level) => {
    const f = byCss.get(fg);
    const b = byCss.get(bg);
    if (!f || !b) return;
    pairs.push({
      fg,
      bg,
      level,
      light: Number(contrast(f.light, b.light).toFixed(2)),
      dark: Number(contrast(f.dark, b.dark).toFixed(2)),
    });
  };

  for (const [fg, bg] of MUST_PAIRS) push(fg, bg, 'must');

  // Body or heading text on a full-strength tint.
  for (const t of tokens) {
    if (t.type === 'COLOR' && /-soft$/.test(t.css)) {
      push('foreground', t.css, 'must');
      push('muted-foreground', t.css, 'info');
    }
  }
  // Muted text on a tinted band is the most common pattern in the section kit,
  // so it is gated, not advised: 4.34:1 shipping as an "info" line is a defect.
  push('muted-foreground', 'muted', 'must');
  push('muted-foreground', 'card', 'must');

  // Shipped alert tints, measured the way the component builds the surface.
  for (const [variant, textCss, alpha] of ALERT_TINTS) {
    const tint = byCss.get(`${variant}-soft`);
    const text = byCss.get(textCss);
    const page = byCss.get('background');
    if (!tint || !text || !page) continue;
    const lightSurface = composite(tint.light, alpha, page.light);
    const darkSurface = composite(tint.dark, alpha, page.dark);
    pairs.push({
      fg: textCss,
      bg: `${variant}-soft${alpha === 1 ? '' : `/${alpha * 100}`} over background`,
      level: 'alert',
      light: Number(contrast(text.light, lightSurface).toFixed(2)),
      dark: Number(contrast(text.dark, darkSurface).toFixed(2)),
      surfaceLight: lightSurface.hex,
      surfaceDark: darkSurface.hex,
    });
  }

  return pairs;
}

/* ------------------------------------------------------------------- output */

function run() {
  const { tokens, skipped, shadowPresets } = buildTokens();
  const pairs = runContrast(tokens);
  const colors = tokens.filter((t) => t.type === 'COLOR');

  const clipped = colors
    .map((t) => ({
      css: t.css,
      delta: Math.max(t.light.clipDelta, t.dark.clipDelta),
    }))
    .filter((c) => c.delta > 0)
    .sort((a, b) => b.delta - a.delta);

  const summary = {
    tokens: tokens.length,
    colors: colors.length,
    numericOrString: tokens.length - colors.length,
    darkChanged: colors.filter((t) => t.light.hex !== t.dark.hex).length,
    clipped,
  };

  const payload = {
    generatedFrom: ['packages/ui/src/styles/base.css', 'packages/ui/src/styles/theme.css'],
    generatedAt: new Date().toISOString(),
    summary,
    tokens: tokens.map((t) => ({
      css: t.css,
      figma: t.figma,
      type: t.type,
      group: t.group,
      source: t.source,
      rawLight: t.rawLight,
      rawDark: t.rawDark,
      light: t.type === 'COLOR' ? t.light.hex : (t.light.number ?? t.light.string),
      dark: t.type === 'COLOR' ? t.dark.hex : (t.dark.number ?? t.dark.string),
      ...(t.type === 'COLOR' ? { alpha: t.light.alpha, clipDelta: Math.max(t.light.clipDelta, t.dark.clipDelta) } : {}),
    })),
    contrast: pairs,
    skipped,
    shadowPresets,
  };
  writeFileSync(OUT_JSON, `${JSON.stringify(payload, null, 2)}\n`);

  writePlugin(tokens);
  writePreview(tokens, pairs);
  report(tokens, pairs, skipped, shadowPresets, summary);

  const failures = pairs.filter((p) => p.level !== 'info' && (p.light < 4.5 || p.dark < 4.5));
  return failures.length > 0 ? 1 : 0;
}

function writePlugin(tokens) {
  mkdirSync(OUT_PLUGIN, { recursive: true });

  const colors = tokens.filter((t) => t.type === 'COLOR');
  const statics = tokens.filter((t) => t.type !== 'COLOR');

  const data = {
    kitName: 'PaalStack Design Kit',
    darkName: 'PaalStack Design Kit (Dark)',
    colors: colors.map((t) => ({
      name: t.figma,
      css: t.css,
      source: t.source,
      scopes: t.scopes,
      light: t.light.figma,
      dark: t.dark.figma,
      differs: t.light.hex !== t.dark.hex,
    })),
    statics: statics.map((t) => ({
      name: t.figma,
      css: t.css,
      type: t.type,
      scopes: t.scopes,
      value: t.type === 'FLOAT' ? t.light.number : t.light.string,
      source: t.source,
    })),
  };

  const code = `// Generated by scripts/figma-kit/generate.mjs — do not edit by hand.
// Builds the PaalStack token collections in the current Figma file.
// Re-running updates values in place; nothing is duplicated.

var DATA = ${JSON.stringify(data, null, 2)};

function notify(msg, error) {
  figma.notify(msg, { timeout: 8000, error: !!error });
}

var api = figma.variables;

function getCollections() {
  if (api.getLocalVariableCollectionsAsync) return api.getLocalVariableCollectionsAsync();
  return Promise.resolve(api.getLocalVariableCollections());
}

function getVariables() {
  if (api.getLocalVariablesAsync) return api.getLocalVariablesAsync();
  return Promise.resolve(api.getLocalVariables());
}

function findCollection(collections, name) {
  for (var i = 0; i < collections.length; i++) {
    if (collections[i].name === name) return collections[i];
  }
  return null;
}

function findVariable(variables, name, collectionId) {
  for (var i = 0; i < variables.length; i++) {
    if (variables[i].name === name && variables[i].variableCollectionId === collectionId) return variables[i];
  }
  return null;
}

function apply(variable, spec, modeId, value) {
  variable.setValueForMode(modeId, value);
  try {
    variable.description = '--' + spec.css + ' (' + spec.source + ')';
  } catch (e) {}
  try {
    if (spec.scopes) variable.scopes = spec.scopes;
  } catch (e) {}
}

async function main() {
  var collections = await getCollections();
  var variables = await getVariables();

  var kit = findCollection(collections, DATA.kitName);
  var modesPath = false;
  var created = false;

  if (kit) {
    modesPath = kit.modes.length > 1;
  } else {
    kit = api.createVariableCollection(DATA.kitName);
    created = true;
    try {
      kit.renameMode(kit.modes[0].modeId, 'Light');
      kit.addMode('Dark');
      modesPath = true;
    } catch (e) {
      modesPath = false;
      try {
        kit.remove();
      } catch (e2) {}
      kit = null;
    }
  }

  var upserted = 0;

  if (modesPath) {
    if (kit.modes.length === 1) kit.addMode('Dark');
    var lightMode = kit.modes[0].modeId;
    var darkMode = kit.modes[1] ? kit.modes[1].modeId : lightMode;
    try {
      kit.renameMode(lightMode, 'Light');
      kit.renameMode(darkMode, 'Dark');
    } catch (e) {}

    for (var i = 0; i < DATA.colors.length; i++) {
      var c = DATA.colors[i];
      var v = findVariable(variables, c.name, kit.id) || api.createVariable(c.name, kit, 'COLOR');
      apply(v, c, lightMode, c.light);
      apply(v, c, darkMode, c.dark);
      upserted++;
    }
    for (var j = 0; j < DATA.statics.length; j++) {
      var s = DATA.statics[j];
      var sv = findVariable(variables, s.name, kit.id) || api.createVariable(s.name, kit, s.type);
      apply(sv, s, lightMode, s.value);
      if (kit.modes[1]) apply(sv, s, darkMode, s.value);
      upserted++;
    }
    notify('PaalStack: ' + upserted + ' variables in one collection with Light + Dark modes.');
  } else {
    var lightCol = findCollection(collections, DATA.kitName);
    if (!lightCol) lightCol = api.createVariableCollection(DATA.kitName);
    var darkCol = findCollection(collections, DATA.darkName);
    if (!darkCol) darkCol = api.createVariableCollection(DATA.darkName);

    var lMode = lightCol.modes[0].modeId;
    var dMode = darkCol.modes[0].modeId;

    for (var k = 0; k < DATA.colors.length; k++) {
      var cc = DATA.colors[k];
      var cv = findVariable(variables, cc.name, lightCol.id) || api.createVariable(cc.name, lightCol, 'COLOR');
      apply(cv, cc, lMode, cc.light);
      if (cc.differs) {
        var dv = findVariable(variables, cc.name, darkCol.id) || api.createVariable(cc.name, darkCol, 'COLOR');
        apply(dv, cc, dMode, cc.dark);
      }
      upserted++;
    }
    for (var m = 0; m < DATA.statics.length; m++) {
      var st = DATA.statics[m];
      var stv = findVariable(variables, st.name, lightCol.id) || api.createVariable(st.name, lightCol, st.type);
      apply(stv, st, lMode, st.value);
      upserted++;
    }
    var darkCount = DATA.colors.filter(function (x) { return x.differs; }).length;
    notify(
      'PaalStack (no variable modes on this plan): ' + upserted + ' variables in "' + DATA.kitName +
        '", plus "' + DATA.darkName + '" holding the ' + darkCount + ' colours that change in dark.'
    );
  }

  figma.closePlugin();
}

main().catch(function (err) {
  notify('PaalStack kit failed: ' + (err && err.message ? err.message : String(err)), true);
  figma.closePlugin();
});
`;

  writeFileSync(join(OUT_PLUGIN, 'code.js'), code);
  writeFileSync(
    join(OUT_PLUGIN, 'manifest.json'),
    `${JSON.stringify(
      { name: 'PaalStack Design Kit', id: 'paalstack-design-kit-tokens', api: '1.0.0', main: 'code.js', editorType: ['figma'] },
      null,
      2
    )}\n`
  );
}

function writePreview(tokens, pairs) {
  const colors = tokens.filter((t) => t.type === 'COLOR');
  const others = tokens.filter((t) => t.type !== 'COLOR');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  const ratioFor = (css, mode) => {
    const p = pairs.find((x) => x.fg === 'foreground' && x.bg === css);
    return p ? p[mode] : null;
  };

  const swatch = (t, mode) => {
    const textOn = mode === 'light' ? '#020817' : '#f8fafc';
    const ratio = ratioFor(t.css, mode);
    return (
      `<div class="sw"><div class="chipwrap"><div class="chip" style="background:${t[mode].hex}"><span style="color:${textOn}">Aa</span></div></div>` +
      `<div class="meta"><b>--${esc(t.css)}</b><code>${t[mode].hex}</code>` +
      (t.light.hex !== t.dark.hex ? '<i>themed</i>' : '') +
      (ratio ? `<u${ratio < 4.5 ? ' class="low"' : ''}>${ratio}:1</u>` : '') +
      `</div></div>`
    );
  };

  const pairRow = (p) =>
    `<tr class="${p.light >= 4.5 && p.dark >= 4.5 ? 'ok' : p.level === 'must' ? 'bad' : 'warn'}">` +
    `<td>--${esc(p.fg)} on --${esc(p.bg)}</td><td>${p.light}:1</td><td>${p.dark}:1</td><td>${p.level}</td></tr>`;

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>PaalStack Design Kit — tokens</title>
<style>
  :root { color-scheme: light dark; }
  body { font: 14px/1.5 ui-sans-serif, system-ui, sans-serif; margin: 32px; }
  h1 { font-size: 20px; margin: 0 0 4px; }
  p.sub { margin: 0 0 28px; opacity: .7; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: .08em; margin: 32px 0 12px; opacity: .7; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 10px; }
  .split { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
  .sw { border: 1px solid rgba(128,128,128,.35); border-radius: 8px; overflow: hidden; }
  .chipwrap { background-color: #fff; background-image: repeating-conic-gradient(#e6e6e6 0% 25%, #fff 0% 50%); background-size: 12px 12px; }
  .chip { height: 52px; display: grid; place-items: center; font-weight: 600; }
  .meta { padding: 6px 8px; display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; font-size: 11px; }
  .meta b { font-weight: 600; overflow-wrap: anywhere; }
  .meta code { opacity: .75; justify-self: end; }
  .meta i { grid-column: 1 / -1; opacity: .6; font-style: normal; }
  .meta u { grid-column: 1 / -1; text-decoration: none; opacity: .6; }
  .meta u.low { color: #b42318; opacity: 1; font-weight: 600; }
  table { border-collapse: collapse; font-size: 12px; }
  th, td { text-align: left; padding: 4px 12px 4px 0; border-bottom: 1px solid rgba(128,128,128,.25); }
  tr.bad td { color: #b42318; font-weight: 600; }
  tr.warn td { opacity: .6; }
  ul { padding-left: 18px; font-size: 12px; opacity: .85; }
</style></head><body>
<h1>PaalStack Design Kit — ${colors.length} colour tokens, ${others.length} scale tokens</h1>
<p class="sub">Generated from packages/ui/src/styles/base.css and theme.css. Re-run <code>node scripts/figma-kit/generate.mjs</code> after changing tokens.</p>
<h2>Colour tokens — light / dark</h2>
<div class="split">
  <div><div class="grid">${colors.map((t) => swatch(t, 'light')).join('')}</div></div>
  <div><div class="grid">${colors.map((t) => swatch(t, 'dark')).join('')}</div></div>
</div>
<h2>Radius, spacing, breakpoints, fonts</h2>
<ul>${others.map((t) => `<li>--${esc(t.css)} = ${esc(t.light.number ?? t.light.string)}</li>`).join('')}</ul>
<h2>Contrast (WCAG 2.x, translucent values composited)</h2>
<table><thead><tr><th>pair</th><th>light</th><th>dark</th><th>gate</th></tr></thead>
<tbody>${pairs.map(pairRow).join('')}</tbody></table>
</body></html>
`;
  writeFileSync(OUT_PREVIEW, html);
}

function report(tokens, pairs, skipped, shadowPresets, summary) {
  const colors = tokens.filter((t) => t.type === 'COLOR');
  const others = tokens.filter((t) => t.type !== 'COLOR');

  if (!QUIET) {
    console.log('\ncolour tokens');
    console.log('  ' + 'token'.padEnd(30) + 'light'.padEnd(12) + 'dark'.padEnd(12) + 'text-on-it');
    for (const t of colors) {
      const p = pairs.find((x) => x.fg === 'foreground' && x.bg === t.css);
      console.log(
        '  ' +
          ('--' + t.css).padEnd(30) +
          t.light.hex.padEnd(12) +
          t.dark.hex.padEnd(12) +
          (p ? `${p.light}/${p.dark}` : t.light.alpha < 1 ? `alpha ${t.light.alpha}` : '')
      );
    }

    console.log('\nradius / spacing / breakpoints / fonts');
    for (const t of others) console.log(`  --${t.css.padEnd(18)} ${t.light.number ?? t.light.string}`);
  }

  const gated = pairs.filter((p) => p.level !== 'info');
  const fails = gated.filter((p) => p.light < 4.5 || p.dark < 4.5);
  const warns = pairs.filter((p) => p.level === 'info' && (p.light < 4.5 || p.dark < 4.5));

  console.log('\nsummary');
  console.log(`  variables         ${summary.tokens} (${summary.colors} colour, ${summary.numericOrString} scale)`);
  console.log(`  dark differs      ${summary.darkChanged} of ${summary.colors} colours`);
  console.log(
    `  gamut clipped     ${
      summary.clipped.length
        ? summary.clipped.map((c) => `--${c.css} (${c.delta < 0.002 ? 'rounding ' : ''}${c.delta.toFixed(4)})`).join(', ')
        : 'none'
    }`
  );
  console.log(`  AA gated pairs    ${gated.length - fails.length}/${gated.length} pass`);

  const alerts = pairs.filter((p) => p.level === 'alert');
  if (alerts.length && !QUIET) {
    console.log('\nalert soft tints, measured as Alert.tsx builds them (30% tint over background)');
    for (const a of alerts) {
      const mark = a.light >= 4.5 && a.dark >= 4.5 ? 'pass' : 'FAIL';
      console.log(
        `  ${'text-' + a.fg.padEnd(22)} on ${a.bg}\n    light ${a.surfaceLight} ${a.light}:1, dark ${a.surfaceDark} ${a.dark}:1  ${mark}`
      );
    }
  }
  if (fails.length) {
    console.log('\nAA FAILURES — these pairs are below 4.5:1 in the library as it stands');
    for (const f of fails) console.log(`  --${f.fg} on --${f.bg}: light ${f.light}:1, dark ${f.dark}:1`);
  }
  if (warns.length && !QUIET) {
    console.log('\ninformational only (muted text on tints, known accepted: step up to --foreground on a tint)');
    for (const w of warns) console.log(`  --${w.fg} on --${w.bg}: light ${w.light}:1, dark ${w.dark}:1`);
  }
  if (skipped.length) {
    console.log('\nnot carried into Figma');
    const seen = new Set();
    for (const s of skipped) {
      if (seen.has(s.reason)) continue;
      seen.add(s.reason);
      const names = skipped.filter((x) => x.reason === s.reason).map((x) => x.name);
      console.log(`  ${names.join(', ')}\n    ${s.reason}`);
    }
  }
  if (shadowPresets.length) console.log(`\nshadow presets for manual effect styles: ${shadowPresets.join(', ')}`);
  console.log(`\nwrote ${OUT_JSON}\nwrote ${OUT_PREVIEW}\nwrote ${OUT_PLUGIN}/manifest.json + code.js`);
}

process.exit(run());

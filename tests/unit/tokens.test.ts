import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(
  new URL('../../src/styles/tokens.css', import.meta.url),
  'utf8',
);

/** Parse `--name: value;` declarations out of a CSS block. */
function declarations(block: string) {
  const out: Record<string, string> = {};
  for (const m of block.matchAll(/(--[\w-]+):\s*([^;]+);/g))
    out[m[1]] = m[2].trim();
  return out;
}

function block(selector: string) {
  const start = css.indexOf(selector);
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    if (css[i] === '}' && --depth === 0) return css.slice(open + 1, i);
  }
  throw new Error(`block not found: ${selector}`);
}

const primitives = declarations(block(':root {'));
const themes = {
  dark: { ...primitives, ...declarations(block(':root {')) },
  light: { ...primitives, ...declarations(block(":root[data-theme='light']")) },
};
const dark = themes.dark;
const light = { ...dark, ...themes.light };

function resolve(vars: Record<string, string>, name: string): string {
  let v = vars[name];
  for (let i = 0; i < 5 && v?.startsWith('var('); i++) v = vars[v.slice(4, -1)];
  return v;
}

function luminance(hex: string) {
  const c = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function ratio(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [foreground token, background token, minimum ratio]
const pairs: [string, string, number][] = [
  ['--c-fg', '--c-bg', 4.5],
  ['--c-fg', '--c-surface', 4.5],
  ['--c-fg', '--c-surface-raised', 4.5],
  ['--c-fg-muted', '--c-bg', 4.5],
  ['--c-fg-muted', '--c-surface', 4.5],
  ['--c-fg-muted', '--c-surface-raised', 4.5],
  ['--c-fg-faint', '--c-bg', 4.5],
  ['--c-fg-faint', '--c-surface', 4.5],
  ['--c-accent', '--c-bg', 4.5],
  ['--c-accent', '--c-surface', 4.5],
  ['--c-accent', '--c-surface-raised', 4.5],
  ['--c-on-accent', '--c-accent', 4.5],
  ['--c-on-brand', '--c-brand', 4.5],
  ['--c-brand-text', '--c-bg', 4.5],
  ['--c-brand-text', '--c-surface', 4.5],
  ['--c-on-hunting', '--c-hunting', 4.5],
  ['--c-hunting-text', '--c-bg', 4.5],
  ['--c-success', '--c-bg', 4.5],
  ['--c-warning', '--c-bg', 4.5],
  ['--c-error', '--c-bg', 4.5],
  ['--c-info', '--c-bg', 4.5],
  ['--c-border-strong', '--c-bg', 3],
  ['--c-border-strong', '--c-surface', 3],
  ['--c-focus', '--c-bg', 3],
  // the soft tint used for alternating bands
  ['--c-fg', '--c-tint', 4.5],
  ['--c-fg-muted', '--c-tint', 4.5],
  ['--c-fg-faint', '--c-tint', 4.5],
  ['--c-accent', '--c-tint', 4.5],
  // leather rooms (same colours in both themes)
  ['--c-on-leather', '--c-leather', 4.5],
  ['--c-on-leather', '--c-leather-deep', 4.5],
  ['--c-on-leather', '--c-leather-hi', 4.5],
  ['--c-on-leather-muted', '--c-leather', 4.5],
  ['--c-on-leather-muted', '--c-leather-hi', 4.5],
  ['--c-leather-accent', '--c-leather', 4.5],
  ['--c-leather-accent', '--c-leather-hi', 4.5],
  ['--c-on-hunting', '--c-hunting', 4.5],
  ['--c-on-leather-muted', '--c-hunting', 4.5],
  ['--c-leather-accent', '--c-hunting', 4.5],
  ['--c-leather-ink', '--c-leather-accent', 4.5],
  ['--c-leather-ink', '--c-leather-accent-hover', 4.5],
];

describe.each([
  ['dark', dark],
  ['light', light],
] as const)('%s theme contrast', (_name, vars) => {
  it.each(pairs)('%s on %s is at least %s:1', (fg, bg, min) => {
    expect(ratio(resolve(vars, fg), resolve(vars, bg))).toBeGreaterThanOrEqual(
      min,
    );
  });
});

describe('logo colours', () => {
  it('keeps the brand primitives equal to the logo (crest and wordmark)', () => {
    expect(primitives['--p-brass-600']).toBe('#9b5e08');
    expect(primitives['--p-burgundy-700']).toBe('#480107');
  });
  it('uses the logo maroon as the light-theme brand colour', () => {
    expect(resolve(light, '--c-brand')).toBe('#480107');
    expect(resolve(light, '--c-accent')).toBe('#9b5e08');
  });
});

describe('token rules', () => {
  it('uses one corner radius', () => {
    expect(css.match(/--radius:/g)).toHaveLength(1);
  });
});

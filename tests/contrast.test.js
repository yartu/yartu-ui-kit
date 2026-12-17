import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../assets/css/tailwind-input.css', import.meta.url), 'utf8');
const block = (selector) => {
  const start = css.indexOf(`${selector} {`);
  return css.slice(start, css.indexOf('\n  }', start));
};
const token = (scope, name) => {
  const m = block(scope).match(new RegExp(`--y-${name}:\\s*(\\d+) (\\d+) (\\d+)`));
  return m ? m.slice(1).map(Number) : null;
};
const lum = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

[':root', '.dark'].forEach((scope) => {
  ['blue-solid', 'hover-blue-solid'].forEach((name) => {
    test(`${scope} ${name} keeps 4.5:1 with on-color text`, () => {
      const text = token(scope, 'on-color') || token(':root', 'on-color');
      assert.ok(ratio(text, token(scope, name)) >= 4.5);
    });
  });
});

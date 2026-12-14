import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const chatDir = join(root, 'components/chat');
const dirs = readdirSync(chatDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

test('every chat component has an SFC and an index.js', () => {
  for (const d of dirs) {
    assert.ok(existsSync(join(chatDir, d, `${d}.vue`)), `${d}.vue`);
    assert.ok(existsSync(join(chatDir, d, 'index.js')), `${d}/index.js`);
  }
});

test('component names are unique and y-chat- prefixed', () => {
  const names = dirs.map((d) => readFileSync(join(chatDir, d, `${d}.vue`), 'utf8').match(/name: '([^']+)'/)?.[1]);
  for (const n of names) assert.match(n, /^y-chat-[a-z-]+$/);
  assert.equal(new Set(names).size, names.length);
});

test('chat index exports every component', () => {
  const idx = readFileSync(join(chatDir, 'index.js'), 'utf8');
  for (const d of dirs) assert.ok(idx.includes(`YChat${d}`), d);
  assert.ok(readFileSync(join(root, 'components/index.js'), 'utf8').includes("export * from './chat'"));
});

test('Chat locale keys match across en/tr/de/ar', async () => {
  const load = async (l) => (await import(join(root, 'locales', `${l}.js`))).default.Chat;
  const en = Object.keys(await load('en')).sort();
  for (const l of ['tr', 'de', 'ar']) assert.deepEqual(Object.keys(await load(l)).sort(), en, l);
});

test('chat keys used by components exist in en', async () => {
  const en = (await import(join(root, 'locales/en.js'))).default.Chat;
  const used = new Set();
  for (const d of dirs) {
    const src = readFileSync(join(chatDir, d, `${d}.vue`), 'utf8');
    for (const m of src.matchAll(/chatT\('([A-Za-z0-9]+)'/g)) used.add(m[1]);
  }
  for (const k of used) assert.ok(k in en, k);
});

test('call card state titles exist in every language', async () => {
  const keys = ['callCalling', 'incomingCall', 'callConnecting', 'callActive', 'callEnded', 'callMissed', 'callDeclined', 'callBusy', 'callFailed'];
  for (const l of ['en', 'tr', 'de', 'ar']) {
    const c = (await import(join(root, 'locales', `${l}.js`))).default.Chat;
    for (const k of keys) assert.ok(typeof c[k] === 'string' && c[k].length > 0, `${l}.${k}`);
  }
});

test('call card maps legacy states and uses an upright glyph', () => {
  const src = readFileSync(join(chatDir, 'CallCard/CallCard.vue'), 'utf8');
  assert.ok(src.includes("incoming: 'ringing'") && src.includes("outgoing: 'calling'"));
  assert.ok(!src.includes('rotate-[135deg]'));
  const g = readFileSync(join(chatDir, 'CallGlyph/CallGlyph.vue'), 'utf8');
  for (const a of ['aria-hidden="true"', 'focusable="false"', 'viewBox="0 0 24 24"', 'fill="currentColor"']) assert.ok(g.includes(a), a);
  assert.ok(g.includes('C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67'), 'hang-up handset spans the full 24 box');
});

test('call bar and mini shells keep a11y roles, logical props and media rules', () => {
  const bar = readFileSync(join(chatDir, 'CallBar/CallBar.vue'), 'utf8');
  const mini = readFileSync(join(chatDir, 'CallMini/CallMini.vue'), 'utf8');
  for (const a of ['role="toolbar"', 'role="timer"', 'aria-live="off"', 'tabular-nums']) assert.ok(bar.includes(a), a);
  assert.ok(mini.includes('role="group"') && mini.includes('role="timer"'));
  for (const src of [bar, mini]) {
    assert.ok(!/\b(left|right)\s*:/.test(src) && !src.includes('v-html'));
    assert.ok(src.includes('prefers-reduced-motion') && src.includes('pointer: coarse'));
  }
  assert.ok(mini.includes('dir="auto"'));
});

test('call button fills keep 3:1 against white icons in both themes', () => {
  const lum = (rgb) => {
    const [r, g, b] = rgb.map((x) => { const s = x / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (rgb) => 1.05 / (lum(rgb) + 0.05);
  const css = readFileSync(join(chatDir, '../../assets/css/chat.css'), 'utf8');
  const tw = readFileSync(join(chatDir, '../../assets/css/tailwind-input.css'), 'utf8');
  const triple = (src, name, nth = 0) => [...src.matchAll(new RegExp(`${name}:\\s*(\\d+) (\\d+) (\\d+);`, 'g'))][nth].slice(1).map(Number);
  assert.ok(ratio(triple(css, '--yc-call-accept')) >= 3);
  assert.ok(ratio(triple(tw, '--y-red-3', 0)) >= 3);
  assert.ok(ratio(triple(tw, '--y-red-3', 1)) >= 3);
});

test('aria-disabled icon buttons are dimmed like native disabled ones', () => {
  const css = readFileSync(join(chatDir, '../../assets/css/chat.css'), 'utf8');
  assert.match(css, /\.yc-btn\[aria-disabled='true'\]\s*\{\s*opacity: 0\.4/);
});

test('call components use only icon classes the font has', () => {
  const files = ['CallBar/CallBar.vue', 'CallCard/CallCard.vue'].map((f) => readFileSync(join(chatDir, f), 'utf8'));
  for (const src of files) assert.doesNotMatch(src, /yi-(users|warning|monitor)\b/);
  assert.match(files[0], /class="yc-call__people" role="img"/);
  assert.match(files[0], /:not\(\[aria-disabled='true'\]\)/);
});

test('failed state and participant count use inline glyphs, not font icons', () => {
  const card = readFileSync(join(chatDir, 'CallCard/CallCard.vue'), 'utf8');
  const bar = readFileSync(join(chatDir, 'CallBar/CallBar.vue'), 'utf8');
  const g = readFileSync(join(chatDir, 'CallGlyph/CallGlyph.vue'), 'utf8');
  assert.match(card, /name="alert"/);
  assert.match(bar, /name="users"/);
  assert.doesNotMatch(card + bar, /yi-(alert|user)\b/);
  for (const n of ['alert', 'users', 'video', 'check']) assert.ok(g.includes(`name === '${n}'`), n);
});

test('call surfaces use tokens, weights 400/800 and a visible border', () => {
  for (const f of ['CallBar/CallBar.vue', 'CallMini/CallMini.vue', 'CallCard/CallCard.vue']) {
    const src = readFileSync(join(chatDir, f), 'utf8');
    assert.doesNotMatch(src, /rgb\(255 255 255/, f);
    assert.doesNotMatch(src, /font-weight:\s*700/, f);
    assert.match(src, /border:\s*1px solid rgb\(var\(--yc-on-rail\) \/ 0\.12\)/, f);
  }
  const mini = readFileSync(join(chatDir, 'CallMini/CallMini.vue'), 'utf8');
  assert.match(mini, /height:\s*var\(--yc-callmini-strip\)/);
});

test('decline fills keep 3:1 and darker than the text red in dark theme', () => {
  const css = readFileSync(join(chatDir, '../../assets/css/chat.css'), 'utf8');
  const m = css.match(/--yc-call-decline-solid:\s*(\d+) (\d+) (\d+);/);
  assert.ok(m);
  const lum = m.slice(1).map(Number).map((x) => { const s = x / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  assert.ok(1.05 / (0.2126 * lum[0] + 0.7152 * lum[1] + 0.0722 * lum[2] + 0.05) >= 4);
});

test('event row meta carries the separator', () => {
  const src = readFileSync(join(chatDir, 'EventRow/EventRow.vue'), 'utf8');
  assert.match(src, /class="yc-ev__meta"> · <bdi>/);
  assert.match(src, /class="yc-ev__line"><span class="yc-ev__text">/);
});

test('incoming video card has its own title key and video glyph in every language', async () => {
  const src = readFileSync(join(chatDir, 'CallCard/CallCard.vue'), 'utf8');
  assert.match(src, /video: \{ type: Boolean/);
  assert.match(src, /props\.video \? 'incomingVideoCall'/);
  assert.match(src, /current === 'ringing' && video" name="video"/);
  for (const l of ['en', 'tr', 'de', 'ar']) {
    const c = (await import(join(root, 'locales', `${l}.js`))).default.Chat;
    assert.ok(c.incomingVideoCall && c.incomingVideoCall !== c.incomingCall, l);
  }
});

test('minimize glyph is a picture-in-picture shape and mini keeps a name floor', () => {
  const g = readFileSync(join(chatDir, 'CallGlyph/CallGlyph.vue'), 'utf8');
  assert.ok(g.includes("name === 'minimize'"));
  const mini = readFileSync(join(chatDir, 'CallMini/CallMini.vue'), 'utf8');
  assert.match(mini, /min-width:\s*4\.5rem/);
  assert.match(mini, /width:\s*min\(320px, calc\(100vw - 32px\)\)/);
});

test('room header keeps names readable on 320px and shows disabled call buttons', () => {
  const src = readFileSync(join(chatDir, 'RoomHeader/RoomHeader.vue'), 'utf8');
  assert.match(src, /@media \(max-width: 359px\)[^]*\.yc-rh \.yc-btn \{\s*min-width: 36px/);
  assert.match(src, /\.yc-rh__calls \.yc-btn\[aria-disabled='true'\] \{\s*background: rgb\(var\(--yc-hover-strong\)\);\s*opacity: 0\.6;/);
});

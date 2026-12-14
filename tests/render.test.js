import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import vue from '@vitejs/plugin-vue';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';

const root = fileURLToPath(new URL('..', import.meta.url));
const server = await createServer({
  root,
  configFile: false,
  plugins: [vue()],
  css: { postcss: { plugins: [] } },
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});
const load = async (name) => (await server.ssrLoadModule(`/components/chat/${name}/${name}.vue`)).default;
const render = async (name, props = {}, slots = {}) => renderToString(createSSRApp({ render: () => h(await_[name], props, slots) }));
const await_ = {};

const cases = {
  Avatar: [{ name: 'Alice Aydin', status: 'online' }, 'AA'],
  Badge: [{ count: 120, tone: 'mention' }, '@99+'],
  RoomItem: [{ name: 'general', kind: 'channel', unread: 3, active: true }, 'yc-room--active'],
  RoomHeader: [{ title: 'design', topic: 'Specs' }, 'Specs'],
  Message: [{ author: 'Bob', time: '10:00', continuation: false }, 'Bob'],
  ReactionBar: [{ reactions: [{ key: 'x', count: 2, mine: true }] }, 'yc-rx__chip--mine'],
  ThreadChip: [{ count: 3 }, 'yc-thread'],
  Divider: [{ label: 'Today', variant: 'new' }, 'yc-div--new'],
  EventRow: [{ variant: 'missed-call' }, 'yc-ev--missed-call'],
  FileCard: [{ name: 'a.pdf', meta: '2 MB' }, 'a.pdf'],
  LinkCard: [{ href: 'javascript:alert(1)', title: 't' }, 'href="#"'],
  MeetingCard: [{ title: 'Standup', state: 'ended' }, 'yc-meet--ended'],
  Composer: [{ canSend: false }, 'yc-comp__send'],
  ComposerStrip: [{ mode: 'edit' }, 'yc-strip--edit'],
  PanelTabs: [{ tabs: [{ id: 'a', label: 'A' }], modelValue: 'a' }, 'aria-selected="true"'],
  Panel: [{ title: 'Room' }, 'yc-panel'],
  EmptyState: [{ title: 'Nothing', level: 3 }, '<h3'],
  CallCard: [{ name: 'Alice', state: 'incoming' }, 'yc-call--incoming'],
  Segmented: [{ options: [{ value: 'a', label: 'A' }], modelValue: 'a' }, 'aria-checked="true"'],
  SettingRow: [{ title: 'Notify' }, 'Notify'],
  Layout: [{ stage: 'room' }, 'yc-layout--room'],
  Banner: [{ tone: 'error' }, 'role="alert"'],
  UploadItem: [{ name: 'a.pdf', progress: 40 }, 'aria-valuenow="40"'],
  BottomTabs: [{ tabs: [{ id: 'c', label: 'Chats', icon: 'yi yi-chat' }], modelValue: 'c' }, 'aria-current="page"'],
};

for (const [name, [props, expected]] of Object.entries(cases)) {
  test(`${name} renders`, async () => {
    await_[name] = await load(name);
    const html = await render(name, props);
    assert.ok(html.includes(expected), `${name}: ${html.slice(0, 200)}`);
  });
}

test('Message renders failed, sending and deleted states', async () => {
  const M = await load('Message');
  const html = async (props) => renderToString(createSSRApp({ render: () => h(M, { author: 'A', ...props }) }));
  assert.match(await html({ state: 'failed' }), /yc-msg--failed[\s\S]*role="alert"/);
  assert.match(await html({ state: 'sending' }), /yc-msg--pending/);
  assert.match(await html({ deleted: true }), /yc-msg__deleted/);
});

test('EmptyState tone adds a glyph', async () => {
  const E = await load('EmptyState');
  const out = await renderToString(createSSRApp({ render: () => h(E, { title: 't', tone: 'lock' }) }));
  assert.ok(out.includes('yc-empty__glyph--lock'));
});

test('UploadItem isolates caption and error for bidi', async () => {
  const U = await load('UploadItem');
  const html = (props) => renderToString(createSSRApp({ render: () => h(U, { name: 'f', ...props }) }));
  assert.ok((await html({ caption: '2,4 MB · %62', progress: 62 })).includes('<bdi>2,4 MB · %62</bdi>'));
  const err = await html({ error: 'x' });
  assert.ok(err.includes('<bdi>x</bdi>') && err.includes('role="alert"'));
});

test('CallCard isolates meta only when present', async () => {
  const C = await load('CallCard');
  const html = (props) => renderToString(createSSRApp({ render: () => h(C, { name: 'n', ...props }) }));
  assert.ok((await html({ meta: '1:05' })).includes('<bdi>1:05</bdi>'));
  assert.ok(!(await html({})).includes('<bdi>'));
});

test('EventRow isolates meta and time', async () => {
  const E = await load('EventRow');
  const out = await renderToString(createSSRApp({ render: () => h(E, { meta: '1:05', time: '10:00' }) }));
  assert.ok(out.includes('<bdi>1:05</bdi>') && out.includes('<bdi>10:00</bdi>'));
});

test.after(() => server.close());

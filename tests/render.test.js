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
  BottomTabs: [{ tabs: [{ id: 'c', label: 'Chats', icon: 'yi yi-chat' }], modelValue: 'c' }, 'aria-current="page"'],
};

for (const [name, [props, expected]] of Object.entries(cases)) {
  test(`${name} renders`, async () => {
    await_[name] = await load(name);
    const html = await render(name, props);
    assert.ok(html.includes(expected), `${name}: ${html.slice(0, 200)}`);
  });
}

test.after(() => server.close());

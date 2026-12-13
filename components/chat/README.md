# Chat kit (`y-chat-*`)

Presentational chat components for Yartu Chat and the Suite chat module. No store, no SDK: props, slots and events only. Tokens live in `assets/css/chat.css` (`--yc-*`, light and `.dark`), strings in `locales/*` under `Chat`. Icons use the `yi` font supplied by the host app.

Try it: `npm run playground`, then open `http://localhost:5173/?view=app` (`view=gallery|list|room|switcher`, `theme=dark`, `lang=tr|en|de|ar`, `density=compact`, `panel=1`).

## Layout

| Component | Purpose |
|---|---|
| `y-chat-layout` | Rail, sidebar, main, panel, bottom tabs; `stage="list|room"` drives the mobile flow; `panel-open`, `show-rail`, `density` |
| `y-chat-workspace-rail` | Account/workspace rail (`items`, `active-id`, `@select`, `@add`) |
| `y-chat-sidebar`, `y-chat-sidebar-section` | Sidebar shell (header/search/footer slots) and collapsible section (`v-model:collapsed`) |
| `y-chat-room-item` | Channel/DM row: `kind`, `status`, `unread`, `mentions`, `preview`, `time`, `muted`, `actions` slot |
| `y-chat-room-header` | Title, topic, `members`, `calls` (voice/video buttons), `actions` slots; `back` for mobile |
| `y-chat-panel`, `y-chat-panel-tabs` | Right panel with tabs (`tabs=[{id,label,count}]`, `v-model`) |
| `y-chat-bottom-tabs` | Mobile tab bar |
| `y-chat-quick-switcher` | Ctrl+K palette (`open`, `results`, `@search`, `@select`, `@close`) |
| `y-chat-empty-state` | Illustrated empty state with actions slot |

## Messages

`y-chat-message` (`author`, `time`, `continuation`, `mention`, `pinned`, `edited`; slots `avatar`, `badges`, `reply`, default body, `attachments`, `reactions`, `thread`, `actions`, `status`), `y-chat-message-actions`, `y-chat-reaction-bar`, `y-chat-thread-chip`, `y-chat-divider` (`variant="day|new"`), `y-chat-event-row` (`variant="info|join|leave|call|video|missed-call|declined|meeting|security"`), `y-chat-file-card`, `y-chat-link-card`, `y-chat-media-tile`, `y-chat-meeting-card`, `y-chat-jump-pill`, `y-chat-member-row`.

## Composer

`y-chat-composer` (slots `strip`, `toolbar`, default editor, `tools`, `hint`; `typing`, `can-send`, `@send`), `y-chat-composer-strip` (`mode="reply|edit"`), `y-chat-format-bar` (`groups`), `y-chat-typing-indicator`.

## Primitives

`y-chat-avatar` (rounded square, presence dot), `y-chat-presence`, `y-chat-badge`, `y-chat-icon-button` (32px, 44px on coarse pointers), `y-chat-search-field`.

## Settings

`y-chat-setting-row` (title, description, control slot) and `y-chat-segmented` (radiogroup, `v-model`, `options=[{value,label}]`), e.g. for a four-way notification routing choice.

## Calls (for the call UI phase)

`y-chat-room-header` `calls` slot, `y-chat-event-row` call variants, `y-chat-call-card` (`state="incoming|outgoing|active"`; buttons use `.yc-call__btn` and `.yc-call__btn--decline`), tokens `--yc-call*`.

## Notes

- Dark mode: add `.dark` to an ancestor. RTL: `dir="rtl"`; the CSS uses logical properties.
- Reduced motion is honoured inside `.yc-root`/`y-chat-layout`.
- See `NOTICE.md` for provenance.

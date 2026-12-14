<template>
  <article
    class="yc-msg"
    :class="{ 'yc-msg--cont': continuation, 'yc-msg--mention': mention, 'yc-msg--pinned': pinned, 'yc-msg--selected': selected, 'yc-msg--pending': pending || state === 'sending', 'yc-msg--failed': state === 'failed', 'yc-msg--deleted': deleted, 'yc-msg--actions-in': actionsInside }"
    :aria-label="authorLabel"
  >
    <div class="yc-msg__gutter">
      <slot name="avatar">
        <y-chat-avatar v-if="!continuation" :name="author" :src="avatarSrc" :seed="seed || author" />
      </slot>
      <time v-if="continuation && time" class="yc-msg__hover-time" :datetime="datetime" :title="fullTime">{{ shortTime }}</time>
    </div>
    <div class="yc-msg__main">
      <div v-if="!continuation" class="yc-msg__head">
        <span class="yc-msg__author" dir="auto">{{ author }}</span>
        <slot name="badges"></slot>
        <time class="yc-msg__time" :datetime="datetime" :title="fullTime">{{ time }}</time>
        <i v-if="pinned" class="yi yi-pinned yc-msg__pin" :title="chatT('pinned')" aria-hidden="true"></i>
      </div>
      <slot name="reply"></slot>
      <div class="yc-msg__body" dir="auto">
        <span v-if="deleted" class="yc-msg__deleted"><i class="yi yi-trash" aria-hidden="true"></i>{{ chatT('deleted') }}</span>
        <template v-else><slot></slot><span v-if="edited" class="yc-msg__edited"> ({{ chatT('edited') }})</span></template>
      </div>
      <div v-if="state" class="yc-msg__state" :class="`yc-msg__state--${state}`" :role="state === 'failed' ? 'alert' : 'status'">
        <i class="yi" :class="state === 'failed' ? 'yi-alert' : 'yi-clock'" aria-hidden="true"></i>
        <span>{{ state === 'failed' ? chatT('failed') : chatT('sending') }}</span>
        <slot name="state"></slot>
      </div>
      <slot name="attachments"></slot>
      <slot name="reactions"></slot>
      <slot name="thread"></slot>
    </div>
    <div v-if="$slots.actions" class="yc-msg__actions"><slot name="actions"></slot></div>
    <span v-if="$slots.status" class="yc-msg__status"><slot name="status"></slot></span>
  </article>
</template>

<script>
export default { name: 'y-chat-message' };
</script>

<script setup>
import { computed } from 'vue';
import YChatAvatar from '../Avatar/Avatar.vue';
import { chatT } from '../utils';

const props = defineProps({
  author: { type: String, default: '' },
  avatarSrc: { type: String, default: '' },
  seed: { type: String, default: '' },
  time: { type: String, default: '' },
  datetime: { type: String, default: '' },
  fullTime: { type: String, default: '' },
  continuation: { type: Boolean, default: false },
  edited: { type: Boolean, default: false },
  mention: { type: Boolean, default: false },
  pinned: { type: Boolean, default: false },
  selected: { type: Boolean, default: false },
  pending: { type: Boolean, default: false },
  state: { type: String, default: '', validator: (v) => ['', 'sending', 'failed'].includes(v) },
  deleted: { type: Boolean, default: false },
  actionsInside: { type: Boolean, default: false },
});
const authorLabel = computed(() => (props.continuation ? undefined : `${props.author} ${props.time}`));
const shortTime = computed(() => props.time.replace(/\s?(AM|PM)$/i, ''));
</script>

<style>
.yc-msg {
  position: relative;
  display: flex;
  gap: var(--yc-gap);
  padding: var(--yc-row-py) 20px;
  border-top: 8px solid transparent;
  background-clip: padding-box;
  transition: background-color var(--yc-dur);
}
.yc-msg--cont {
  border-top-width: 0;
}
.yc-msg:hover,
.yc-msg:focus-within,
.yc-msg--selected {
  background: rgb(var(--yc-hover));
}
.yc-msg--mention {
  background: rgb(var(--yc-mention) / 0.12);
  box-shadow: inset 3px 0 0 rgb(var(--yc-mention));
}
[dir='rtl'] .yc-msg--mention {
  box-shadow: inset -3px 0 0 rgb(var(--yc-mention));
}
.yc-msg--mention:hover {
  background: rgb(var(--yc-mention) / 0.18);
}
.yc-msg--pending .yc-msg__main,
.yc-msg--pending .yc-msg__gutter {
  opacity: 0.6;
}
.yc-msg--failed,
.yc-msg--failed:hover {
  background: rgb(var(--yc-danger) / 0.07);
  box-shadow: inset 3px 0 0 rgb(var(--yc-danger));
}
[dir='rtl'] .yc-msg--failed {
  box-shadow: inset -3px 0 0 rgb(var(--yc-danger));
}
.yc-msg__state {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 6px;
  margin-top: 2px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
  font-weight: 600;
  line-height: 20px;
}
.yc-msg__state--failed {
  color: rgb(var(--yc-danger));
}
.yc-msg__state .yc-msg__link {
  min-height: 24px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--yc-r-sm);
  background: transparent;
  color: rgb(var(--yc-accent));
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition-property: background-color, scale;
  transition-duration: var(--yc-dur);
}
.yc-msg__state .yc-msg__link:active {
  scale: 0.96;
}
.yc-msg__state .yc-msg__link:hover {
  background: rgb(var(--yc-hover-strong));
}
.yc-msg__state .yc-msg__link--danger {
  color: rgb(var(--yc-danger));
}
.yc-msg__deleted {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px;
  border: 1px dashed rgb(var(--yc-line));
  border-radius: var(--yc-r-md);
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-base);
  font-style: italic;
  line-height: 20px;
}
@media (pointer: coarse) {
  .yc-msg__state .yc-msg__link {
    min-height: 44px;
  }
}
.yc-msg__gutter {
  display: flex;
  width: var(--yc-avatar);
  flex: none;
  justify-content: center;
  padding-top: 2px;
}
.yc-msg__hover-time {
  display: none;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-2xs);
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.yc-msg:hover .yc-msg__hover-time,
.yc-msg:focus-within .yc-msg__hover-time {
  display: block;
}
.yc-msg__main {
  min-width: 0;
  flex: 1;
}
.yc-msg__head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  line-height: 20px;
}
.yc-msg__author {
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-base);
  font-weight: 800;
}
.yc-msg__time {
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
  font-variant-numeric: tabular-nums;
}
.yc-msg__pin {
  color: rgb(var(--yc-mention));
  font-size: var(--yc-fs-xs);
}
.yc-msg__body {
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-md);
  line-height: 22px;
  overflow-wrap: anywhere;
}
.yc-msg__edited {
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-2xs);
}
.yc-msg__actions {
  position: absolute;
  inset-block-start: -8px;
  inset-inline-end: 20px;
  z-index: 2;
  opacity: 0;
  pointer-events: none;
  transform: translateY(2px);
  transition: opacity var(--yc-dur), transform var(--yc-dur) var(--yc-ease);
}
.yc-msg:hover .yc-msg__actions,
.yc-msg:focus-within .yc-msg__actions,
.yc-msg--selected .yc-msg__actions {
  opacity: 1;
  pointer-events: auto;
  transform: none;
}
.yc-msg--actions-in .yc-msg__actions {
  inset-block-start: 2px;
}
.yc-msg__actions:has(.yc-ma--pin) {
  opacity: 1;
  pointer-events: auto;
  transform: none;
}
.yc-msg__status {
  align-self: flex-end;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
}
@media (max-width: 767px) {
  .yc-msg {
    padding-inline: 12px;
  }
  .yc-msg__actions {
    opacity: 1;
    pointer-events: auto;
    transform: none;
  }
}
@media (pointer: coarse) {
  .yc-msg:hover {
    background: transparent;
  }
}
</style>

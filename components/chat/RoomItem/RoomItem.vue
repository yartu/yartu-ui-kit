<template>
  <div
    class="yc-room yc-focus"
    :class="{ 'yc-room--active': active, 'yc-room--unread': unread > 0 || mentions > 0, 'yc-room--muted': muted, 'yc-room--rich': rich }"
    :role="role"
    :tabindex="tabindex"
    :aria-current="active ? 'true' : undefined"
    @click="$emit('click', $event)"
    @keydown.enter.self.prevent="$emit('click', $event)"
    @keydown.space.self.prevent="$emit('click', $event)"
  >
    <span v-if="glyph" class="yc-room__glyph" aria-hidden="true">
      <i v-if="kind === 'private'" class="yi yi-lock"></i>
      <span v-else>#</span>
    </span>
    <slot v-else name="avatar" :rich="rich">
      <y-chat-avatar :name="name" :src="avatarSrc" :seed="seed || name" :size="rich ? 'md' : 'sm'" :status="status" :icon="icon" />
    </slot>
    <span class="yc-room__body">
      <span class="yc-room__line">
        <span class="yc-room__name" dir="auto">{{ name }}</span>
        <slot name="badges"></slot>
        <i v-if="muted" class="yi yi-do-not-distrub yc-room__muted" :title="mutedLabel" aria-hidden="true"></i>
        <span v-if="rich && time" class="yc-room__time">{{ time }}</span>
      </span>
      <span v-if="rich" class="yc-room__line">
        <span class="yc-room__preview" dir="auto">{{ preview }}</span>
        <y-chat-badge :count="mentions" tone="mention" />
        <y-chat-badge :count="unread" :tone="muted ? 'muted' : 'accent'" />
      </span>
      <slot name="below"></slot>
    </span>
    <span v-if="!rich" class="yc-room__tail">
      <y-chat-badge :count="mentions" tone="mention" />
      <y-chat-badge :count="unread" :tone="muted ? 'muted' : 'accent'" />
    </span>
    <span class="yc-room__actions"><slot name="actions"></slot></span>
    <slot></slot>
  </div>
</template>

<script>
export default { name: 'y-chat-room-item' };
</script>

<script setup>
import { computed } from 'vue';
import YChatAvatar from '../Avatar/Avatar.vue';
import YChatBadge from '../Badge/Badge.vue';
import { chatT } from '../utils';

const props = defineProps({
  name: { type: String, required: true },
  kind: { type: String, default: 'channel' },
  avatarSrc: { type: String, default: '' },
  icon: { type: String, default: '' },
  seed: { type: String, default: '' },
  status: { type: String, default: '' },
  unread: { type: Number, default: 0 },
  mentions: { type: Number, default: 0 },
  preview: { type: String, default: '' },
  time: { type: String, default: '' },
  active: { type: Boolean, default: false },
  muted: { type: Boolean, default: false },
  role: { type: String, default: 'button' },
  variant: { type: String, default: 'auto' },
  hasAvatar: { type: Boolean, default: false },
});
defineEmits(['click']);
const rich = computed(() => (props.variant === 'auto' ? !!props.preview || !!props.time : props.variant === 'rich'));
const glyph = computed(() => ['channel', 'private'].includes(props.kind) && !props.avatarSrc && !props.icon && !props.hasAvatar);
const tabindex = computed(() => (props.role === 'option' && !props.active ? -1 : 0));
const mutedLabel = computed(() => chatT('muted'));
</script>

<style>
.yc-room {
  position: relative;
  display: flex;
  min-height: 32px;
  align-items: center;
  gap: 10px;
  border-radius: var(--yc-r-md);
  padding: 4px 8px;
  color: rgb(var(--yc-text-2));
  cursor: pointer;
  user-select: none;
  transition: background-color var(--yc-dur) var(--yc-ease);
}
.yc-room--rich {
  min-height: 56px;
  padding: 8px;
}
.yc-room:hover {
  background: rgb(var(--yc-side-hover));
}
.yc-room--active,
.yc-room--active:hover {
  background: rgb(var(--yc-side-active) / 0.14);
  color: rgb(var(--yc-text));
}
.yc-room--active::before {
  content: '';
  position: absolute;
  inset-block: 8px;
  inset-inline-start: -8px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: rgb(var(--yc-accent));
}
[dir='rtl'] .yc-room--active::before {
  border-radius: 3px 0 0 3px;
}
.yc-room--muted {
  opacity: 0.72;
}
.yc-room__glyph {
  display: inline-flex;
  width: 28px;
  flex: none;
  align-items: center;
  justify-content: center;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-lg);
  font-weight: 600;
}
.yc-room--active .yc-room__glyph {
  color: rgb(var(--yc-accent));
}
.yc-room__body {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 1px;
}
.yc-room__line {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 6px;
}
.yc-room__name {
  min-width: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--yc-fs-base);
  font-weight: 500;
  line-height: 20px;
}
.yc-room--unread .yc-room__name,
.yc-room--active .yc-room__name {
  color: rgb(var(--yc-text));
  font-weight: 700;
}
.yc-room__time {
  flex: none;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
}
.yc-room__preview {
  min-width: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-sm);
  line-height: 18px;
}
.yc-room--unread .yc-room__preview {
  color: rgb(var(--yc-text-2));
}
.yc-room__muted {
  flex: none;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
}
.yc-room__tail {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
}
.yc-room__actions {
  display: none;
  flex: none;
  align-items: center;
}
.yc-room:hover .yc-room__actions,
.yc-room:focus-within .yc-room__actions {
  display: inline-flex;
}
@media (pointer: coarse) {
  .yc-room {
    min-height: 44px;
  }
  .yc-room__actions {
    display: none !important;
  }
}
</style>

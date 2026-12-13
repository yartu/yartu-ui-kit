<template>
  <button type="button" class="yc-thread yc-focus" @click="$emit('open', $event)">
    <span class="yc-thread__stack">
      <slot name="avatars"><y-chat-avatar v-for="(p, i) in participants.slice(0, 3)" :key="i" :name="p.name" :src="p.src" :seed="p.seed || p.name" size="xs" /></slot>
    </span>
    <span class="yc-thread__count">{{ text }}</span>
    <span v-if="last" class="yc-thread__last">{{ last }}</span>
    <i class="yi yi-chevron-right yc-thread__go rtl:-scale-x-100" aria-hidden="true"></i>
  </button>
</template>

<script>
export default { name: 'y-chat-thread-chip' };
</script>

<script setup>
import { computed } from 'vue';
import YChatAvatar from '../Avatar/Avatar.vue';
import { chatT } from '../utils';

const props = defineProps({
  count: { type: Number, default: 1 },
  participants: { type: Array, default: () => [] },
  last: { type: String, default: '' },
  label: { type: String, default: '' },
});
defineEmits(['open']);
const text = computed(() => props.label || (props.count === 1 ? chatT('reply1') : chatT('replies', { count: props.count })));
</script>

<style>
.yc-thread {
  display: inline-flex;
  max-width: 100%;
  min-height: 30px;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
  border: 1px solid transparent;
  border-radius: var(--yc-r-md);
  padding-block: 3px;
  padding-inline: 4px 8px;
  color: rgb(var(--yc-accent));
  font-size: var(--yc-fs-sm);
  font-weight: 700;
  transition: background-color var(--yc-dur), border-color var(--yc-dur);
}
.yc-thread:hover {
  border-color: rgb(var(--yc-line));
  background: rgb(var(--yc-raised));
}
.yc-thread__stack {
  display: inline-flex;
}
.yc-thread__stack .yc-avatar + .yc-avatar {
  margin-inline-start: -6px;
}
.yc-thread__stack .yc-avatar__face {
  box-shadow: 0 0 0 2px rgb(var(--yc-canvas));
}
.yc-thread__last {
  color: rgb(var(--yc-muted));
  font-weight: 500;
}
.yc-thread__go {
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
  opacity: 0;
}
.yc-thread:hover .yc-thread__go {
  opacity: 1;
}
</style>

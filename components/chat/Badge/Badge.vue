<template>
  <span v-if="dot" class="yc-badge yc-badge--dot" :class="`yc-badge--${tone}`" :aria-label="label" role="img"></span>
  <span v-else-if="count > 0" class="yc-badge" :class="`yc-badge--${tone}`" :aria-label="label" role="img">
    <span aria-hidden="true">{{ text }}</span>
  </span>
</template>

<script>
export default { name: 'y-chat-badge' };
</script>

<script setup>
import { computed } from 'vue';
import { chatT } from '../utils';

const props = defineProps({
  count: { type: Number, default: 0 },
  tone: { type: String, default: 'accent' },
  max: { type: Number, default: 99 },
  dot: { type: Boolean, default: false },
});
const text = computed(() => `${props.tone === 'mention' ? '@' : ''}${props.count > props.max ? `${props.max}+` : props.count}`);
const label = computed(() => chatT(props.tone === 'mention' ? 'mentions' : 'unread', { count: props.count }));
</script>

<style>
.yc-badge {
  display: inline-flex;
  min-width: 18px;
  height: 18px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  padding: 0 5px;
  background: rgb(var(--yc-accent-solid));
  color: rgb(var(--yc-on-accent));
  font-size: var(--yc-fs-2xs);
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.yc-badge--mention {
  background: rgb(var(--yc-danger));
}
.yc-badge--muted {
  background: rgb(var(--yc-hover-strong));
  color: rgb(var(--yc-muted));
}
.yc-badge--dot {
  min-width: 8px;
  width: 8px;
  height: 8px;
  padding: 0;
}
</style>

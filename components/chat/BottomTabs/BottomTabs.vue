<template>
  <nav class="yc-bt" :aria-label="chatT('navTabs')">
    <button
      v-for="t in tabs"
      :key="t.id"
      type="button"
      class="yc-bt__tab yc-focus"
      :class="{ 'yc-bt__tab--on': t.id === modelValue }"
      :aria-current="t.id === modelValue ? 'page' : undefined"
      @click="$emit('update:modelValue', t.id)"
    >
      <span class="yc-bt__icon">
        <i :class="t.icon" aria-hidden="true"></i>
        <span v-if="t.badge" class="yc-bt__badge"><y-chat-badge :count="t.badge" :tone="t.mention ? 'mention' : 'accent'" /></span>
      </span>
      <span class="yc-bt__label">{{ t.label }}</span>
    </button>
  </nav>
</template>

<script>
export default { name: 'y-chat-bottom-tabs' };
</script>

<script setup>
import YChatBadge from '../Badge/Badge.vue';
import { chatT } from '../utils';

defineProps({
  tabs: { type: Array, default: () => [] },
  modelValue: { type: String, default: '' },
});
defineEmits(['update:modelValue']);
</script>

<style>
.yc-bt {
  display: flex;
  flex: none;
  border-top: 1px solid rgb(var(--yc-line));
  background: rgb(var(--yc-canvas));
  padding-bottom: env(safe-area-inset-bottom);
}
.yc-bt__tab {
  display: flex;
  min-height: 56px;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-2xs);
  font-weight: 700;
}
.yc-bt__tab--on {
  color: rgb(var(--yc-accent));
}
.yc-bt__icon {
  position: relative;
  display: inline-flex;
  font-size: var(--yc-icon-lg);
}
.yc-bt__badge {
  position: absolute;
  inset-block-start: -6px;
  inset-inline-start: 60%;
}
</style>

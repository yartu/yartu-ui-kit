<template>
  <div class="yc-ma yc-pop" role="toolbar" :aria-label="label || chatT('more')">
    <y-chat-icon-button v-for="a in actions" :key="a.id" :icon="a.icon" :label="a.label" :pressed="a.pressed ?? null" class="yc-ma__btn" @click="$emit('action', a.id, $event)" />
    <slot></slot>
  </div>
</template>

<script>
export default { name: 'y-chat-message-actions' };
</script>

<script setup>
import YChatIconButton from '../IconButton/IconButton.vue';
import { chatT } from '../utils';

defineProps({
  actions: { type: Array, default: () => [] },
  label: { type: String, default: '' },
});
defineEmits(['action']);
</script>

<style>
.yc-ma {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  padding: 2px;
  border-radius: var(--yc-r-md);
  box-shadow: var(--yc-shadow-float);
}
.yc-ma__btn {
  font-size: var(--yc-fs-lg);
}
</style>

<template>
  <transition name="yc-fade">
    <button v-if="visible" type="button" class="yc-jump yc-focus" @click="$emit('jump')">
      <i class="yi yi-arrow-down" aria-hidden="true"></i>
      <span>{{ count > 0 ? chatT('jumpNew', { count }) : chatT('jumpLatest') }}</span>
    </button>
  </transition>
</template>

<script>
export default { name: 'y-chat-jump-pill' };
</script>

<script setup>
import { chatT } from '../utils';

defineProps({
  visible: { type: Boolean, default: true },
  count: { type: Number, default: 0 },
});
defineEmits(['jump']);
</script>

<style>
.yc-jump {
  position: absolute;
  inset-block-end: 12px;
  inset-inline-start: 50%;
  z-index: 3;
  display: inline-flex;
  height: 32px;
  align-items: center;
  gap: 6px;
  transform: translateX(-50%);
  border-radius: 9999px;
  background: rgb(var(--yc-accent-solid));
  padding: 0 14px;
  box-shadow: var(--yc-shadow-pop);
  color: rgb(var(--yc-on-accent));
  font-size: var(--yc-fs-sm);
  font-weight: 700;
}
[dir='rtl'] .yc-jump {
  transform: translateX(50%);
}
.yc-jump:hover {
  filter: brightness(0.9);
}
</style>

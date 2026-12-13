<template>
  <div class="yc-typing" role="status" aria-live="polite">
    <template v-if="text">
      <span class="yc-typing__dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="yc-typing__text">{{ text }}</span>
    </template>
  </div>
</template>

<script>
export default { name: 'y-chat-typing-indicator' };
</script>

<script setup>
import { computed } from 'vue';
import { chatT } from '../utils';

const props = defineProps({ names: { type: Array, default: () => [] } });
const text = computed(() => {
  const n = props.names;
  if (!n.length) return '';
  if (n.length === 1) return chatT('typing1', { a: n[0] });
  if (n.length === 2) return chatT('typing2', { a: n[0], b: n[1] });
  return chatT('typingMany');
});
</script>

<style>
.yc-typing {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 4px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
  font-weight: 600;
}
.yc-typing__dots {
  display: inline-flex;
  gap: 3px;
}
.yc-typing__dots i {
  width: 5px;
  height: 5px;
  border-radius: 9999px;
  background: currentColor;
  animation: yc-dot 1.2s infinite ease-in-out;
}
.yc-typing__dots i:nth-child(2) {
  animation-delay: 0.15s;
}
.yc-typing__dots i:nth-child(3) {
  animation-delay: 0.3s;
}
</style>

<template>
  <div class="yc-fmt" role="toolbar" :aria-label="chatT('composer')">
    <template v-for="(g, gi) in groups" :key="gi">
      <span v-if="gi" class="yc-fmt__sep" aria-hidden="true"></span>
      <y-chat-icon-button v-for="b in g" :key="b.id" :icon="b.icon" :label="b.label" :pressed="!!b.active" :disabled="b.disabled" @click="$emit('command', b.id)" />
    </template>
    <slot></slot>
  </div>
</template>

<script>
export default { name: 'y-chat-format-bar' };
</script>

<script setup>
import YChatIconButton from '../IconButton/IconButton.vue';
import { chatT } from '../utils';

defineProps({
  groups: { type: Array, default: () => [] },
});
defineEmits(['command']);
</script>

<style>
.yc-fmt {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1px;
}
.yc-fmt .yc-btn {
  font-size: var(--yc-fs-lg);
}
.yc-fmt__sep {
  width: 1px;
  height: 16px;
  margin-inline: 4px;
  background: rgb(var(--yc-line));
}
</style>

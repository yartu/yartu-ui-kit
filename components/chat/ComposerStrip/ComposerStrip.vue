<template>
  <div class="yc-strip" :class="`yc-strip--${mode}`">
    <i :class="mode === 'edit' ? 'yi yi-rename' : 'yi yi-reply rtl:-scale-x-100'" aria-hidden="true"></i>
    <div class="yc-strip__text">
      <span class="yc-strip__title">{{ title || (mode === 'edit' ? chatT('editing') : chatT('replyingTo', { name })) }}</span>
      <span v-if="preview" class="yc-strip__preview" dir="auto">{{ preview }}</span>
    </div>
    <y-chat-icon-button icon="yi yi-close" :label="cancelLabel || chatT('cancel')" @click="$emit('cancel')" />
  </div>
</template>

<script>
export default { name: 'y-chat-composer-strip' };
</script>

<script setup>
import YChatIconButton from '../IconButton/IconButton.vue';
import { chatT } from '../utils';

defineProps({
  mode: { type: String, default: 'reply' },
  name: { type: String, default: '' },
  preview: { type: String, default: '' },
  title: { type: String, default: '' },
  cancelLabel: { type: String, default: '' },
});
defineEmits(['cancel']);
</script>

<style>
.yc-strip {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid rgb(var(--yc-line));
  border-radius: var(--yc-r-lg) var(--yc-r-lg) 0 0;
  background: rgb(var(--yc-accent) / 0.07);
  padding-block: 4px;
  padding-inline: 12px 6px;
  color: rgb(var(--yc-accent));
  font-size: var(--yc-fs-md);
}
.yc-strip--edit {
  background: rgb(var(--yc-mention) / 0.12);
  color: rgb(var(--y-orange));
}
.yc-strip__text {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  line-height: 18px;
}
.yc-strip__title {
  font-size: var(--yc-fs-xs);
  font-weight: 700;
}
.yc-strip__preview {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgb(var(--yc-text-2));
  font-size: var(--yc-fs-sm);
}
</style>

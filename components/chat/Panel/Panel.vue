<template>
  <section class="yc-panel" :class="{ 'yc-panel--back': back }" :aria-label="title">
    <header class="yc-panel__head">
      <y-chat-icon-button v-if="back" class="yc-panel__back" icon="yi yi-chevron-left rtl:-scale-x-100" :label="chatT('back')" @click="$emit('back')" />
      <h2 class="yc-panel__title" dir="auto">{{ title }}</h2>
      <slot name="actions"></slot>
      <y-chat-icon-button class="yc-panel__close" icon="yi yi-close" :label="chatT('close')" @click="$emit('close')" />
    </header>
    <y-chat-panel-tabs v-if="tabs.length" :tabs="tabs" :label="tabsLabel" :model-value="modelValue" @update:model-value="(v) => $emit('update:modelValue', v)" />
    <div :id="modelValue ? `yc-tabpanel-${modelValue}` : undefined" class="yc-panel__body yc-scroll" :role="tabs.length ? 'tabpanel' : undefined" :aria-labelledby="modelValue ? `yc-tab-${modelValue}` : undefined">
      <slot></slot>
    </div>
    <footer v-if="$slots.footer" class="yc-panel__foot"><slot name="footer"></slot></footer>
  </section>
</template>

<script>
export default { name: 'y-chat-panel' };
</script>

<script setup>
import YChatIconButton from '../IconButton/IconButton.vue';
import YChatPanelTabs from '../PanelTabs/PanelTabs.vue';
import { chatT } from '../utils';

defineProps({
  title: { type: String, required: true },
  tabs: { type: Array, default: () => [] },
  modelValue: { type: String, default: '' },
  back: { type: Boolean, default: false },
  tabsLabel: { type: String, default: '' },
});
defineEmits(['close', 'back', 'update:modelValue']);
</script>

<style>
.yc-panel {
  display: flex;
  min-height: 0;
  height: 100%;
  flex-direction: column;
  background: rgb(var(--yc-canvas));
}
.yc-panel__head {
  display: flex;
  min-height: var(--yc-header-h);
  flex: none;
  align-items: center;
  gap: 4px;
  padding-inline: 16px 8px;
}
.yc-panel__title {
  margin: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-lg);
  font-weight: 800;
}
.yc-panel__body {
  display: flex;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  overflow-y: auto;
}
@media (min-width: 768px) {
  .yc-panel__back {
    display: none;
  }
}
@media (max-width: 767px) {
  .yc-panel--back .yc-panel__close {
    display: none;
  }
}
.yc-panel__foot {
  flex: none;
  border-top: 1px solid rgb(var(--yc-line));
  padding: 8px 12px;
}
</style>

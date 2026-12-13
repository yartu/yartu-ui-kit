<template>
  <section class="yc-section">
    <header class="yc-section__head">
      <button
        type="button"
        class="yc-section__toggle yc-focus"
        :aria-expanded="String(open)"
        :aria-controls="id"
        :title="open ? chatT('collapse') : chatT('expand')"
        @click="toggle"
      >
        <i class="yi yi-chevron-down yc-section__chev" :class="{ 'yc-section__chev--closed': !open }" aria-hidden="true"></i>
        <span class="yc-section__title">{{ title }}</span>
        <y-chat-badge v-if="!open" :count="unread" :tone="mentions ? 'mention' : 'accent'" />
      </button>
      <span class="yc-section__actions"><slot name="actions"></slot></span>
    </header>
    <div v-show="open" :id="id" class="yc-section__body"><slot></slot></div>
  </section>
</template>

<script>
export default { name: 'y-chat-sidebar-section' };
</script>

<script setup>
import { ref, watch, useId } from 'vue';
import YChatBadge from '../Badge/Badge.vue';
import { chatT } from '../utils';

const props = defineProps({
  title: { type: String, required: true },
  collapsed: { type: Boolean, default: false },
  unread: { type: Number, default: 0 },
  mentions: { type: Number, default: 0 },
});
const emit = defineEmits(['update:collapsed']);
const id = `yc-sec-${useId()}`;
const open = ref(!props.collapsed);
watch(() => props.collapsed, (v) => (open.value = !v));
const toggle = () => {
  open.value = !open.value;
  emit('update:collapsed', !open.value);
};
</script>

<style>
.yc-section {
  padding-block: 4px;
}
.yc-section__head {
  display: flex;
  align-items: center;
  padding-inline: 4px 2px;
}
.yc-section__toggle {
  display: flex;
  min-height: 28px;
  flex: 1;
  align-items: center;
  gap: 4px;
  border-radius: var(--yc-r-sm);
  padding-inline: 4px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
  font-weight: 700;
  letter-spacing: 0.02em;
  text-align: start;
  text-transform: uppercase;
}
.yc-section__toggle:hover {
  color: rgb(var(--yc-text));
}
.yc-section__title {
  flex: 1;
}
.yc-section__chev {
  font-size: var(--yc-fs-xs);
  transition: transform var(--yc-dur) var(--yc-ease);
}
.yc-section__chev--closed {
  transform: rotate(-90deg);
}
[dir='rtl'] .yc-section__chev--closed {
  transform: rotate(90deg);
}
.yc-section__actions {
  display: inline-flex;
  opacity: 0;
  transition: opacity var(--yc-dur);
}
.yc-section:hover .yc-section__actions,
.yc-section:focus-within .yc-section__actions {
  opacity: 1;
}
@media (pointer: coarse) {
  .yc-section__toggle {
    min-height: 44px;
  }
  .yc-section__actions {
    opacity: 1;
  }
}
.yc-section__body {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding-inline: 4px;
}
</style>

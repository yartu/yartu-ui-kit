<template>
  <div class="yc-ptabs" role="tablist" :aria-label="label || chatT('tabs')" @keydown="onKey">
    <button
      v-for="t in tabs"
      :id="`yc-tab-${t.id}`"
      :key="t.id"
      ref="btns"
      type="button"
      role="tab"
      class="yc-ptabs__tab yc-focus"
      :class="{ 'yc-ptabs__tab--on': t.id === modelValue }"
      :aria-selected="String(t.id === modelValue)"
      :aria-controls="`yc-tabpanel-${t.id}`"
      :tabindex="t.id === modelValue ? 0 : -1"
      @click="$emit('update:modelValue', t.id)"
    >
      <span>{{ t.label }}</span>
      <span v-if="t.count" class="yc-ptabs__count" :role="t.countLabel ? 'img' : undefined" :aria-label="t.countLabel"><span :aria-hidden="t.countLabel ? 'true' : undefined">{{ t.count > 99 ? '99+' : t.count }}</span></span>
    </button>
  </div>
</template>

<script>
export default { name: 'y-chat-panel-tabs' };
</script>

<script setup>
import { ref, nextTick } from 'vue';
import { chatT } from '../utils';

const props = defineProps({
  tabs: { type: Array, default: () => [] },
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
});
const emit = defineEmits(['update:modelValue']);
const btns = ref([]);
const onKey = (e) => {
  const keys = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 };
  const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
  let step = keys[e.key];
  if (!step && e.key !== 'Home' && e.key !== 'End') return;
  if (rtl && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) step = -step;
  const i = props.tabs.findIndex((t) => t.id === props.modelValue);
  const n = props.tabs.length;
  const next = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : (i + step + n) % n;
  e.preventDefault();
  emit('update:modelValue', props.tabs[next].id);
  nextTick(() => btns.value[next]?.focus());
};
</script>

<style>
.yc-ptabs {
  display: flex;
  gap: 2px;
  overflow-x: auto;
  border-bottom: 1px solid rgb(var(--yc-line));
  padding-inline: 8px;
  scrollbar-width: none;
}
.yc-ptabs__tab {
  position: relative;
  display: inline-flex;
  min-height: 40px;
  flex: 1 1 auto;
  align-items: center;
  justify-content: center;
  gap: 5px;
  white-space: nowrap;
  padding-inline: 8px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-sm);
  font-weight: 700;
  transition: color var(--yc-dur);
}
.yc-ptabs__tab:hover {
  color: rgb(var(--yc-text));
}
.yc-ptabs__tab--on {
  color: rgb(var(--yc-accent));
}
.yc-ptabs__tab--on::after {
  content: '';
  position: absolute;
  inset-inline: 8px;
  inset-block-end: -1px;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: rgb(var(--yc-accent));
}
@media (pointer: coarse) {
  .yc-ptabs__tab {
    min-height: 44px;
  }
}
.yc-ptabs__count {
  border-radius: 9999px;
  background: rgb(var(--yc-hover-strong));
  padding: 0 6px;
  font-size: var(--yc-fs-2xs);
  line-height: 16px;
}
</style>

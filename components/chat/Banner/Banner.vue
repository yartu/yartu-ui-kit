<template>
  <div class="yc-banner" :class="`yc-banner--${tone}`" :role="tone === 'error' ? 'alert' : 'status'">
    <i class="yc-banner__icon yi" :class="icon || defaultIcon" aria-hidden="true"></i>
    <span class="yc-banner__text"><slot></slot></span>
    <span v-if="$slots.actions" class="yc-banner__actions"><slot name="actions"></slot></span>
  </div>
</template>

<script>
export default { name: 'y-chat-banner' };
</script>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  tone: { type: String, default: 'info', validator: (v) => ['info', 'warn', 'error', 'ok'].includes(v) },
  icon: { type: String, default: '' },
});
const defaultIcon = computed(() => ({ info: 'yi-info', warn: 'yi-alert', error: 'yi-error', ok: 'yi-check' })[props.tone]);
</script>

<style>
.yc-banner {
  --yc-tone: var(--yc-accent);
  display: flex;
  min-height: 36px;
  align-items: center;
  gap: 10px;
  padding: 6px 16px;
  border-block-end: 1px solid rgb(var(--yc-tone) / 0.28);
  background: rgb(var(--yc-tone) / 0.1);
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-sm);
  font-weight: 600;
  line-height: 20px;
  text-wrap: pretty;
}
.yc-banner--warn {
  --yc-tone: var(--y-yellow);
}
.yc-banner--error {
  --yc-tone: var(--yc-danger);
}
.yc-banner--ok {
  --yc-tone: var(--yc-online);
}
.yc-banner__icon {
  flex: none;
  color: rgb(var(--yc-tone));
  font-size: var(--yc-fs-lg);
}
.yc-banner__text {
  min-width: 0;
  flex: 1;
}
.yc-banner__actions {
  display: flex;
  flex: none;
  gap: 4px;
}
.yc-banner__btn {
  min-height: 28px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--yc-r-sm);
  background: transparent;
  color: rgb(var(--yc-accent));
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background-color var(--yc-dur);
}
.yc-banner__btn:hover:not(:disabled) {
  background: rgb(var(--yc-tone) / 0.16);
}
.yc-banner__btn:disabled {
  opacity: 0.6;
  cursor: default;
}
@media (pointer: coarse) {
  .yc-banner,
  .yc-banner__btn {
    min-height: 44px;
  }
}
</style>

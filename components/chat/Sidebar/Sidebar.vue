<template>
  <nav class="yc-side" :aria-label="label || chatT('sidebar')">
    <header v-if="$slots.header" class="yc-side__head"><slot name="header"></slot></header>
    <div v-if="$slots.search" class="yc-side__search"><slot name="search"></slot></div>
    <div class="yc-side__scroll yc-scroll"><slot></slot></div>
    <footer v-if="$slots.footer" class="yc-side__foot"><slot name="footer"></slot></footer>
  </nav>
</template>

<script>
export default { name: 'y-chat-sidebar' };
</script>

<script setup>
import { chatT } from '../utils';

defineProps({ label: { type: String, default: '' } });
</script>

<style>
.yc-side {
  --yc-ring: var(--yc-side);
  display: flex;
  min-height: 0;
  width: 100%;
  flex-direction: column;
  background: rgb(var(--yc-side));
  border-inline-end: 1px solid rgb(var(--yc-line));
  color: rgb(var(--yc-text-2));
}
.yc-side__head {
  display: flex;
  min-height: var(--yc-header-h);
  flex: none;
  align-items: center;
  gap: 8px;
  padding-inline: 16px 10px;
  font-size: var(--yc-fs-lg);
  font-weight: 800;
  color: rgb(var(--yc-text));
}
.yc-side__search {
  flex: none;
  padding: 0 12px 8px;
}
.yc-side__scroll {
  min-height: 0;
  flex: 1;
  overflow-y: auto;
  padding: 4px 8px 12px;
}
.yc-side__foot {
  flex: none;
  border-top: 1px solid rgb(var(--yc-line));
  padding: 10px 12px;
}
</style>

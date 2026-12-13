<template>
  <div class="yc-set" :class="{ 'yc-set--stack': stack }" role="group" :aria-labelledby="`${id}-t`" :aria-describedby="description ? `${id}-d` : undefined">
    <div class="yc-set__text">
      <span :id="`${id}-t`" class="yc-set__title">{{ title }}</span>
      <span v-if="description" :id="`${id}-d`" class="yc-set__desc">{{ description }}</span>
    </div>
    <div class="yc-set__control"><slot></slot></div>
  </div>
</template>

<script>
export default { name: 'y-chat-setting-row' };
</script>

<script setup>
import { useId } from 'vue';

defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  stack: { type: Boolean, default: false },
});
const id = `yc-set-${useId()}`;
</script>

<style>
.yc-set {
  display: flex;
  min-height: 56px;
  align-items: center;
  gap: 16px;
  border-bottom: 1px solid rgb(var(--yc-line));
  padding: 10px 0;
}
.yc-set--stack {
  align-items: flex-start;
  flex-direction: column;
  gap: 8px;
}
.yc-set__text {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}
.yc-set__title {
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-base);
  font-weight: 700;
}
.yc-set__desc {
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-sm);
  line-height: 18px;
}
.yc-set__control {
  display: flex;
  flex: none;
  align-items: center;
}
.yc-set--stack .yc-set__control {
  width: 100%;
}
</style>

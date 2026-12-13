<template>
  <div class="yc-div" :class="`yc-div--${variant}`" role="separator" :aria-label="label">
    <span class="yc-div__line"></span>
    <span class="yc-div__label">{{ label }}</span>
    <span class="yc-div__line"></span>
  </div>
</template>

<script>
export default { name: 'y-chat-divider' };
</script>

<script setup>
defineProps({
  label: { type: String, required: true },
  variant: { type: String, default: 'day' },
});
</script>

<style>
.yc-div {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px 6px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
  font-weight: 700;
}
.yc-div__line {
  height: 1px;
  flex: 1;
  background: rgb(var(--yc-line));
}
.yc-div--day .yc-div__label {
  border: 1px solid rgb(var(--yc-line));
  border-radius: 9999px;
  background: rgb(var(--yc-canvas));
  padding: 2px 12px;
}
.yc-div--new {
  color: rgb(var(--yc-danger));
}
.yc-div--new .yc-div__line {
  background: rgb(var(--yc-danger) / 0.5);
}
.yc-div--new .yc-div__label {
  border-radius: 9999px;
  background: rgb(var(--yc-danger) / 0.1);
  padding: 2px 10px;
}
</style>

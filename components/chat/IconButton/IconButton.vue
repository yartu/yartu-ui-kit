<template>
  <button
    type="button"
    class="yc-btn yc-focus"
    :class="{ 'yc-btn--lg': size === 'lg' }"
    :aria-label="label"
    :title="label"
    :aria-pressed="pressed === null ? undefined : String(pressed)"
    :disabled="disabled"
  >
    <slot><i v-if="icon" :class="icon" aria-hidden="true"></i></slot>
  </button>
</template>

<script>
export default { name: 'y-chat-icon-button' };
</script>

<script setup>
defineProps({
  icon: { type: String, default: '' },
  label: { type: String, required: true },
  pressed: { type: Boolean, default: null },
  disabled: { type: Boolean, default: false },
  size: { type: String, default: 'md' },
});
</script>

<style>
.yc-btn--lg {
  min-width: 44px;
  height: 44px;
  font-size: var(--yc-icon-lg);
}
</style>

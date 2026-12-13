<template>
  <div class="yc-search">
    <i class="yi yi-search yc-search__icon" aria-hidden="true"></i>
    <input
      ref="el"
      class="yc-search__input"
      type="search"
      :value="modelValue"
      :placeholder="placeholder"
      :aria-label="label || placeholder"
      autocomplete="off"
      @input="$emit('update:modelValue', $event.target.value)"
      @keydown.enter="$emit('enter', $event)"
      @keydown.down="$emit('down', $event)"
    />
    <button v-if="shortcut" type="button" class="yc-search__kbd yc-focus" :aria-label="shortcutLabel || shortcut" @click="$emit('shortcut')">{{ shortcut }}</button>
  </div>
</template>

<script>
export default { name: 'y-chat-search-field' };
</script>

<script setup>
import { ref } from 'vue';

defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  label: { type: String, default: '' },
  shortcut: { type: String, default: '' },
  shortcutLabel: { type: String, default: '' },
});
defineEmits(['update:modelValue', 'enter', 'down', 'shortcut']);
const el = ref(null);
defineExpose({ focus: () => el.value?.focus() });
</script>

<style>
.yc-search {
  display: flex;
  height: 34px;
  align-items: center;
  gap: 8px;
  border: 1px solid rgb(var(--y-grey-5));
  border-radius: var(--yc-r-md);
  background: rgb(var(--yc-canvas));
  padding-inline: 10px 6px;
  color: rgb(var(--yc-muted));
  transition: border-color var(--yc-dur), box-shadow var(--yc-dur);
}
.yc-search:focus-within {
  border-color: rgb(var(--yc-accent));
  box-shadow: 0 0 0 3px rgb(var(--yc-accent) / 0.18);
}
.yc-search__input {
  min-width: 0;
  flex: 1;
  border: 0;
  background: transparent;
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-base);
  outline: none;
}
.yc-search .yc-search__input,
.yc-search .yc-search__input:focus,
.yc-search .yc-search__input:focus-visible {
  outline: none !important;
  box-shadow: none;
}
.yc-search__input::-webkit-search-cancel-button {
  display: none;
}
.yc-search__kbd {
  flex: none;
  border: 1px solid rgb(var(--yc-line));
  border-radius: 6px;
  padding: 0 6px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-2xs);
  font-weight: 600;
  line-height: 18px;
}
@media (pointer: coarse) {
  .yc-search {
    height: 44px;
  }
  .yc-search__input {
    font-size: var(--yc-fs-lg);
  }
}
</style>

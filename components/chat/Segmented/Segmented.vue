<template>
  <div class="yc-seg" role="radiogroup" :aria-label="label" @keydown="onKey">
    <button
      v-for="(o, i) in options"
      :key="o.value"
      ref="btns"
      type="button"
      role="radio"
      class="yc-seg__opt yc-focus"
      :class="{ 'yc-seg__opt--on': o.value === modelValue }"
      :aria-checked="String(o.value === modelValue)"
      :tabindex="o.value === modelValue || (!hasValue && i === 0) ? 0 : -1"
      :disabled="o.disabled"
      @click="$emit('update:modelValue', o.value)"
    >{{ o.label }}</button>
  </div>
</template>

<script>
export default { name: 'y-chat-segmented' };
</script>

<script setup>
import { computed, nextTick, ref } from 'vue';

const props = defineProps({
  options: { type: Array, default: () => [] },
  modelValue: { type: [String, Number], default: '' },
  label: { type: String, default: '' },
});
const emit = defineEmits(['update:modelValue']);
const btns = ref([]);
const hasValue = computed(() => props.options.some((o) => o.value === props.modelValue));
const onKey = (e) => {
  const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!dir) return;
  const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
  const step = rtl && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') ? -dir : dir;
  const enabled = props.options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);
  if (!enabled.length) return;
  const cur = enabled.indexOf(props.options.findIndex((o) => o.value === props.modelValue));
  const next = cur < 0 ? enabled[step < 0 ? enabled.length - 1 : 0] : enabled[(cur + step + enabled.length) % enabled.length];
  e.preventDefault();
  emit('update:modelValue', props.options[next].value);
  nextTick(() => btns.value[next]?.focus());
};
</script>

<style>
.yc-seg {
  display: inline-flex;
  max-width: 100%;
  flex-wrap: wrap;
  gap: 2px;
  border-radius: var(--yc-r-md);
  background: rgb(var(--yc-hover-strong));
  padding: 2px;
}
.yc-seg__opt {
  min-height: max(30px, var(--yc-touch));
  border-radius: calc(var(--yc-r-md) - 2px);
  padding: 0 12px;
  color: rgb(var(--yc-text-2));
  font-size: var(--yc-fs-sm);
  font-weight: 700;
  transition: background-color var(--yc-dur), color var(--yc-dur);
}
.yc-seg__opt--on {
  background: rgb(var(--yc-raised));
  box-shadow: var(--yc-shadow-float);
  color: rgb(var(--yc-accent));
}
.yc-seg__opt:disabled {
  opacity: 0.4;
}
</style>

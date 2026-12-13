<template>
  <div class="yc-rx" role="group" :aria-label="chatT('react')">
    <button
      v-for="r in reactions"
      :key="r.key"
      type="button"
      class="yc-rx__chip yc-focus"
      :class="{ 'yc-rx__chip--mine': r.mine }"
      :aria-pressed="String(!!r.mine)"
      :title="r.title"
      @click="$emit('toggle', r)"
    >
      <span class="yc-rx__emoji" aria-hidden="true">{{ r.key }}</span>
      <span class="yc-rx__count">{{ r.count }}</span>
      <span class="yc-sr">{{ r.title || r.key }}</span>
    </button>
    <button v-if="canAdd" type="button" class="yc-rx__chip yc-rx__add yc-focus" :aria-label="chatT('react')" :title="chatT('react')" @click="$emit('add', $event)">
      <i class="yi yi-add-reaction" aria-hidden="true"></i>
    </button>
  </div>
</template>

<script>
export default { name: 'y-chat-reaction-bar' };
</script>

<script setup>
import { chatT } from '../utils';

defineProps({
  reactions: { type: Array, default: () => [] },
  canAdd: { type: Boolean, default: true },
});
defineEmits(['toggle', 'add']);
</script>

<style>
.yc-rx {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 6px;
}
.yc-rx__chip {
  display: inline-flex;
  height: 26px;
  align-items: center;
  gap: 5px;
  border: 1px solid rgb(var(--yc-line));
  border-radius: 9999px;
  background: rgb(var(--yc-hover));
  padding: 0 9px;
  color: rgb(var(--yc-text-2));
  font-size: var(--yc-fs-sm);
  font-weight: 600;
  transition: background-color var(--yc-dur), border-color var(--yc-dur), transform 90ms;
}
.yc-rx__chip:hover {
  background: rgb(var(--yc-hover-strong));
}
.yc-rx__chip:active {
  transform: scale(0.95);
}
.yc-rx__chip--mine {
  border-color: rgb(var(--yc-accent) / 0.55);
  background: rgb(var(--yc-accent) / 0.12);
  color: rgb(var(--yc-accent));
}
.yc-rx__emoji {
  font-size: var(--yc-fs-md);
  line-height: 1;
}
.yc-rx__count {
  font-variant-numeric: tabular-nums;
}
.yc-rx__add {
  width: 30px;
  justify-content: center;
  padding: 0;
  color: rgb(var(--yc-muted));
  opacity: 0;
}
.yc-msg:hover .yc-rx__add,
.yc-rx__add:focus-visible,
.yc-rx:focus-within .yc-rx__add {
  opacity: 1;
}
@media (pointer: coarse) {
  .yc-rx__add {
    opacity: 1;
  }
  .yc-rx__chip {
    height: 32px;
  }
}
</style>

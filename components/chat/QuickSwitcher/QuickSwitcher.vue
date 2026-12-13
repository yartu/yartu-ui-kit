<template>
  <transition name="yc-fade">
    <div v-if="open" class="yc-qs" @mousedown.self="$emit('close')" @keydown.esc.stop="$emit('close')" @keydown.tab="trap">
      <div class="yc-qs__box yc-pop yc-enter" role="dialog" aria-modal="true" :aria-label="chatT('switcher')">
        <div class="yc-qs__input">
          <i class="yi yi-search" aria-hidden="true"></i>
          <input
            ref="input"
            v-model="query"
            type="text"
            role="combobox"
            aria-expanded="true"
            :aria-controls="listId"
            :aria-activedescendant="items.length ? `${listId}-${cursor}` : undefined"
            :placeholder="chatT('switcherHint')"
            autocomplete="off"
            @keydown.down.prevent="move(1)"
            @keydown.up.prevent="move(-1)"
            @keydown.enter.prevent="!$event.isComposing && choose(items[cursor])"
          />
          <kbd class="yc-qs__kbd">Esc</kbd>
        </div>
        <ul :id="listId" class="yc-qs__list yc-scroll" role="listbox">
          <li
            v-for="(it, i) in items"
            :id="`${listId}-${i}`"
            :key="it.id"
            role="option"
            class="yc-qs__item"
            :class="{ 'yc-qs__item--on': i === cursor }"
            :aria-selected="String(i === cursor)"
            @mousemove="cursor = i"
            @click="choose(it)"
          >
            <slot name="avatar" :item="it"><y-chat-avatar :name="it.name" :src="it.avatarSrc" :status="it.status" size="sm" /></slot>
            <span class="yc-qs__name" dir="auto">{{ it.name }}</span>
            <span v-if="it.hint" class="yc-qs__hint">{{ it.hint }}</span>
            <y-chat-badge :count="it.unread || 0" />
          </li>
          <li v-if="!items.length" class="yc-qs__none">{{ chatT('noResults') }}</li>
        </ul>
      </div>
    </div>
  </transition>
</template>

<script>
export default { name: 'y-chat-quick-switcher' };
</script>

<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue';
import YChatAvatar from '../Avatar/Avatar.vue';
import YChatBadge from '../Badge/Badge.vue';
import { chatT } from '../utils';

const props = defineProps({
  open: { type: Boolean, default: false },
  results: { type: Array, default: () => [] },
});
const emit = defineEmits(['close', 'select', 'search']);
const listId = `yc-qs-${useId()}`;
const input = ref(null);
const query = ref('');
const cursor = ref(0);
const items = computed(() => props.results);
watch(items, (v) => {
  if (cursor.value >= v.length) cursor.value = Math.max(0, v.length - 1);
});
watch(query, (q) => {
  cursor.value = 0;
  emit('search', q);
});
let opener = null;
const trap = (e) => {
  e.preventDefault();
  input.value?.focus();
};
watch(() => props.open, (v) => {
  if (!v) {
    opener?.focus?.();
    opener = null;
    return;
  }
  opener = document.activeElement;
  query.value = '';
  cursor.value = 0;
  nextTick(() => input.value?.focus());
});
const move = (d) => {
  if (items.value.length) cursor.value = (cursor.value + d + items.value.length) % items.value.length;
};
const choose = (it) => {
  if (it) emit('select', it);
};
</script>

<style>
.yc-qs {
  position: fixed;
  inset: 0;
  z-index: 1001;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: rgb(var(--y-overlay) / 0.45);
  padding: 12vh 16px 16px;
}
.yc-qs__box {
  width: min(100%, 560px);
  overflow: hidden;
  box-shadow: var(--yc-shadow-modal);
  border-radius: var(--yc-r-xl);
}
.yc-qs__input {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid rgb(var(--yc-line));
  padding: 0 16px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xl);
}
.yc-qs__input input {
  height: 52px;
  flex: 1;
  border: 0;
  background: transparent;
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-lg);
  outline: none;
}
.yc-qs__kbd {
  border: 1px solid rgb(var(--yc-line));
  border-radius: 6px;
  padding: 1px 6px;
  font-family: inherit;
  font-size: var(--yc-fs-2xs);
}
.yc-qs__list {
  max-height: 340px;
  margin: 0;
  overflow-y: auto;
  padding: 6px;
  list-style: none;
}
.yc-qs__item {
  display: flex;
  min-height: 44px;
  align-items: center;
  gap: 10px;
  border-radius: var(--yc-r-md);
  padding: 6px 10px;
  color: rgb(var(--yc-text));
  cursor: pointer;
}
.yc-qs__item--on {
  background: rgb(var(--yc-accent) / 0.14);
}
.yc-qs__name {
  min-width: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--yc-fs-base);
  font-weight: 700;
}
.yc-qs__hint {
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
}
.yc-qs__none {
  padding: 24px;
  color: rgb(var(--yc-muted));
  text-align: center;
  font-size: var(--yc-fs-base);
}
</style>

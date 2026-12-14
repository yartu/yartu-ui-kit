<template>
  <nav class="yc-rail" :aria-label="chatT('rail')">
    <div class="yc-rail__top"><slot name="top"></slot></div>
    <ul class="yc-rail__list">
      <li v-for="item in items" :key="item.id">
        <button
          type="button"
          class="yc-rail__item yc-focus"
          :class="{ 'yc-rail__item--active': item.id === activeId }"
          :aria-label="item.label"
          :title="item.label"
          :aria-current="item.id === activeId ? 'true' : undefined"
          @click="$emit('select', item)"
        >
          <y-chat-avatar :name="item.label" :src="item.avatarSrc" :seed="item.id" size="lg" style="--yc-a: 40px" />
          <span v-if="item.unread" class="yc-rail__badge"><y-chat-badge :count="item.unread" :tone="item.mentions ? 'mention' : 'accent'" /></span>
        </button>
      </li>
    </ul>
    <button v-if="canAdd" type="button" class="yc-rail__add yc-focus" :aria-label="chatT('addWorkspace')" :title="chatT('addWorkspace')" @click="$emit('add')">
      <i class="yi yi-add" aria-hidden="true"></i>
    </button>
    <div class="yc-rail__bottom"><slot name="bottom"></slot></div>
  </nav>
</template>

<script>
export default { name: 'y-chat-workspace-rail' };
</script>

<script setup>
import YChatAvatar from '../Avatar/Avatar.vue';
import YChatBadge from '../Badge/Badge.vue';
import { chatT } from '../utils';

defineProps({
  items: { type: Array, default: () => [] },
  activeId: { type: [String, Number], default: '' },
  canAdd: { type: Boolean, default: true },
});
defineEmits(['select', 'add']);
</script>

<style>
.yc-rail {
  --yc-ring: var(--yc-rail);
  display: flex;
  width: var(--yc-rail-w);
  flex: none;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: rgb(var(--yc-rail));
  padding-block: 12px;
  color: rgb(var(--yc-on-rail));
}
.yc-rail__top,
.yc-rail__bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.yc-rail__bottom {
  margin-block-start: auto;
}
.yc-rail__list {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.yc-rail__item {
  position: relative;
  display: block;
  border-radius: 12px;
  padding: 2px;
  opacity: 0.78;
  transition: opacity var(--yc-dur), background-color var(--yc-dur);
}
.yc-rail__item:hover {
  opacity: 1;
  background: rgb(var(--yc-rail-hover) / 0.1);
}
.yc-rail__item--active {
  opacity: 1;
  background: rgb(var(--yc-rail-hover) / 0.16);
}
.yc-rail__item--active::before {
  content: '';
  position: absolute;
  inset-block: 10px;
  inset-inline-start: -8px;
  width: 4px;
  border-radius: 0 4px 4px 0;
  background: rgb(var(--yc-on-rail));
}
[dir='rtl'] .yc-rail__item--active::before {
  border-radius: 4px 0 0 4px;
}
.yc-rail__badge {
  position: absolute;
  inset-block-start: -4px;
  inset-inline-end: -4px;
  border-radius: 9999px;
  box-shadow: 0 0 0 2px rgb(var(--yc-rail));
}
.yc-rail__lock {
  display: inline-flex;
  width: 18px;
  height: 18px;
  align-items: center;
  justify-content: center;
  background: rgb(var(--yc-rail));
  color: rgb(var(--yc-on-rail));
  font-size: var(--yc-fs-3xs);
}
.yc-rail__add {
  display: inline-flex;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border: 1.5px dashed rgb(var(--yc-on-rail) / 0.4);
  border-radius: 12px;
  color: rgb(var(--yc-on-rail) / 0.75);
  font-size: var(--yc-fs-xl);
  transition: all var(--yc-dur);
}
.yc-rail__add:hover {
  border-color: rgb(var(--yc-on-rail));
  color: rgb(var(--yc-on-rail));
  background: rgb(var(--yc-on-rail) / 0.08);
}
</style>

<template>
  <div class="yc-member">
    <slot name="avatar"><y-chat-avatar :name="name" :src="avatarSrc" :status="status" /></slot>
    <span class="yc-member__text">
      <span class="yc-member__name" dir="auto">{{ name }}</span>
      <span v-if="subtitle" class="yc-member__sub" dir="auto">{{ subtitle }}</span>
    </span>
    <span v-if="role" class="yc-member__role">{{ role }}</span>
    <slot name="badges"></slot>
    <span class="yc-member__actions"><slot name="actions"></slot></span>
  </div>
</template>

<script>
export default { name: 'y-chat-member-row' };
</script>

<script setup>
import YChatAvatar from '../Avatar/Avatar.vue';

defineProps({
  name: { type: String, required: true },
  subtitle: { type: String, default: '' },
  avatarSrc: { type: String, default: '' },
  status: { type: String, default: '' },
  role: { type: String, default: '' },
});
</script>

<style>
.yc-member {
  display: flex;
  min-height: 52px;
  align-items: center;
  gap: 12px;
  padding: 6px 16px;
  transition: background-color var(--yc-dur);
}
.yc-member:hover {
  background: rgb(var(--yc-hover));
}
.yc-member__text {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
}
.yc-member__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-base);
  font-weight: 700;
  line-height: 20px;
}
.yc-member__sub {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
}
.yc-member__role {
  flex: none;
  border-radius: 9999px;
  background: rgb(var(--yc-accent) / 0.12);
  padding: 1px 8px;
  color: rgb(var(--yc-accent));
  font-size: var(--yc-fs-2xs);
  font-weight: 700;
}
.yc-member__actions {
  display: inline-flex;
  flex: none;
}
</style>

<template>
  <div class="yc-call" :class="`yc-call--${state}`" role="group" :aria-label="title">
    <y-chat-avatar :name="name" :src="avatarSrc" size="lg" shape="circle" :class="{ 'yc-call__ring': state !== 'active' }" />
    <div class="yc-call__text">
      <span class="yc-call__name" dir="auto">{{ name }}</span>
      <span class="yc-call__state">{{ title }}<template v-if="meta"> · <bdi>{{ meta }}</bdi></template></span>
    </div>
    <div class="yc-call__actions"><slot></slot></div>
  </div>
</template>

<script>
export default { name: 'y-chat-call-card' };
</script>

<script setup>
import { computed } from 'vue';
import YChatAvatar from '../Avatar/Avatar.vue';
import { chatT } from '../utils';

const props = defineProps({
  name: { type: String, required: true },
  avatarSrc: { type: String, default: '' },
  state: { type: String, default: 'incoming' },
  meta: { type: String, default: '' },
});
const title = computed(() => chatT({ incoming: 'incomingCall', outgoing: 'outgoingCall', active: 'inCall' }[props.state] || 'inCall'));
</script>

<style>
.yc-call {
  display: flex;
  width: min(100%, 360px);
  align-items: center;
  gap: 14px;
  border-radius: var(--yc-r-xl);
  background: rgb(var(--yc-call-surface));
  padding: 14px 16px;
  box-shadow: var(--yc-shadow-modal);
  color: rgb(var(--yc-on-accent));
}
.yc-call__ring .yc-avatar__face {
  animation: yc-ring 1.6s infinite;
}
.yc-call__text {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
}
.yc-call__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--yc-fs-lg);
  font-weight: 800;
}
.yc-call__state {
  color: rgb(var(--yc-on-rail) / 0.72);
  font-size: var(--yc-fs-sm);
}
.yc-call__actions {
  display: flex;
  flex: none;
  gap: 8px;
}
.yc-call__btn {
  display: inline-flex;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: rgb(var(--yc-call));
  color: rgb(var(--yc-on-accent));
  font-size: var(--yc-fs-xl);
}
.yc-call__btn--decline {
  background: rgb(var(--yc-call-decline));
}
@media (prefers-reduced-motion: reduce) {
  .yc-call__ring .yc-avatar__face {
    animation: none;
  }
}
</style>

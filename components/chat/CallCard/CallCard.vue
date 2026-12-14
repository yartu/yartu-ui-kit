<template>
  <div class="yc-call" :class="`yc-call--${state}`" role="group" :aria-label="title">
    <y-chat-avatar :name="name" :src="avatarSrc" size="lg" shape="circle" :class="{ 'yc-call__ring': pulsing }" />
    <div class="yc-call__text">
      <span class="yc-call__name" dir="auto">{{ name }}</span>
      <span class="yc-call__state">
        <y-chat-call-glyph v-if="current === 'failed'" name="alert" class="yc-call__sicon yc-call__sicon--bad" />
        <y-chat-call-glyph v-else-if="current === 'ringing' && video" name="video" class="yc-call__sicon" />
        <i v-else-if="icon" :class="['yc-call__sicon', icon, { 'yc-call__sicon--bad': bad }]" aria-hidden="true"></i>
        <span v-else-if="current === 'connecting'" class="yc-call__spin" aria-hidden="true"></span>
        {{ title }}<template v-if="meta"> · <bdi>{{ meta }}</bdi></template>
      </span>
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
import YChatCallGlyph from '../CallGlyph/CallGlyph.vue';
import { chatT } from '../utils';

const props = defineProps({
  name: { type: String, required: true },
  avatarSrc: { type: String, default: '' },
  state: { type: String, default: 'incoming' },
  meta: { type: String, default: '' },
  video: { type: Boolean, default: false },
});
const legacy = { incoming: 'ringing', outgoing: 'calling' };
const keys = {
  calling: 'callCalling',
  ringing: 'incomingCall',
  connecting: 'callConnecting',
  active: 'callActive',
  ended: 'callEnded',
  missed: 'callMissed',
  declined: 'callDeclined',
  busy: 'callBusy',
  failed: 'callFailed',
};
const current = computed(() => {
  const s = legacy[props.state] || props.state;
  return s in keys ? s : 'active';
});
const title = computed(() => chatT(current.value === 'ringing' && props.video ? 'incomingVideoCall' : keys[current.value]));
const pulsing = computed(() => current.value === 'calling' || current.value === 'ringing');
const bad = computed(() => current.value === 'missed' || current.value === 'failed');
const icon = computed(() => ({ calling: 'yi yi-phone', ringing: 'yi yi-phone', missed: 'yi yi-phone' })[current.value] || '');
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
  border: 1px solid rgb(var(--yc-on-rail) / 0.12);
  box-shadow: var(--yc-shadow-modal);
  color: rgb(var(--yc-on-accent));
}
.yc-call__ring .yc-avatar__face {
  animation: yc-ring 1.6s infinite;
}
.yc-call__sicon {
  margin-inline-end: 4px;
}
.yc-call__sicon--bad {
  color: rgb(var(--yc-call-decline));
}
.yc-call__spin {
  display: inline-block;
  width: 16px;
  height: 16px;
  margin-inline-end: 4px;
  border: 2px solid rgb(var(--yc-on-rail) / 0.32);
  border-top-color: rgb(var(--yc-on-accent));
  border-radius: 9999px;
  vertical-align: middle;
  animation: yc-call-spin 0.9s linear infinite;
}
@keyframes yc-call-spin {
  to {
    transform: rotate(360deg);
  }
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
  background: rgb(var(--yc-call-accept));
  color: rgb(var(--yc-on-accent));
  font-size: var(--yc-fs-xl);
}
.yc-call__btn--decline {
  background: rgb(var(--yc-call-decline-solid));
}
@media (prefers-reduced-motion: reduce) {
  .yc-call__ring .yc-avatar__face {
    animation: none;
    box-shadow: 0 0 0 2px rgb(var(--yc-call));
  }
  .yc-call__spin {
    animation: none;
    border-color: rgb(var(--yc-on-accent));
    border-width: 8px;
  }
}
</style>

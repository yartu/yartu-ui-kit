<template>
  <div class="yc-meet" :class="`yc-meet--${state}`">
    <span class="yc-meet__icon" aria-hidden="true"><i class="yi yi-new-conference"></i></span>
    <div class="yc-meet__text">
      <span class="yc-meet__title" dir="auto">{{ title }}</span>
      <span class="yc-meet__meta">
        <span v-if="stateLabel" class="yc-meet__state">{{ stateLabel }}</span>
        <span v-if="meta">{{ meta }}</span>
      </span>
      <slot></slot>
    </div>
    <span class="yc-meet__actions"><slot name="actions"></slot></span>
  </div>
</template>

<script>
export default { name: 'y-chat-meeting-card' };
</script>

<script setup>
import { computed } from 'vue';
import { chatT } from '../utils';

const props = defineProps({
  title: { type: String, required: true },
  state: { type: String, default: '' },
  meta: { type: String, default: '' },
});
const stateLabel = computed(() => {
  const key = { live: 'meetingLive', ended: 'meetingEnded', scheduled: 'meetingScheduled' }[props.state];
  return key ? chatT(key) : '';
});
</script>

<style>
.yc-meet {
  display: flex;
  max-width: 440px;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
  border: 1px solid rgb(var(--yc-line));
  border-radius: var(--yc-r-lg);
  background: rgb(var(--yc-raised));
  padding: 10px 12px;
}
.yc-meet--live {
  border-color: rgb(var(--yc-call) / 0.5);
  background: rgb(var(--yc-call) / 0.07);
}
.yc-meet__icon {
  display: inline-flex;
  width: 40px;
  height: 40px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: var(--yc-r-md);
  background: rgb(var(--yc-accent) / 0.12);
  color: rgb(var(--yc-accent));
  font-size: var(--yc-fs-xl);
}
.yc-meet--live .yc-meet__icon {
  background: rgb(var(--yc-call) / 0.18);
  color: rgb(var(--yc-call));
}
.yc-meet__text {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 1px;
}
.yc-meet__title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-base);
  font-weight: 700;
}
.yc-meet__meta {
  display: flex;
  gap: 8px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
}
.yc-meet__state {
  font-weight: 700;
}
.yc-meet--live .yc-meet__state {
  color: rgb(var(--yc-call));
}
.yc-meet__actions {
  display: inline-flex;
  flex: none;
  gap: 6px;
}
</style>

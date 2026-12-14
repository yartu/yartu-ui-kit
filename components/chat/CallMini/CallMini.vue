<template>
  <div class="yc-callmini" role="group" :aria-label="label || chatT('callMini')">
    <div class="yc-callmini__video"><slot name="video"></slot></div>
    <div class="yc-callmini__strip">
      <span class="yc-callmini__name" dir="auto">{{ name }}</span>
      <span class="yc-call__time" role="timer" aria-live="off">{{ duration }}</span>
      <div class="yc-callmini__actions"><slot></slot></div>
    </div>
  </div>
</template>

<script>
export default { name: 'y-chat-call-mini' };
</script>

<script setup>
import { chatT } from '../utils';

defineProps({
  name: { type: String, default: '' },
  duration: { type: String, default: '' },
  label: { type: String, default: '' },
});
</script>

<style>
.yc-callmini {
  display: flex;
  width: 320px;
  max-width: 100%;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--yc-r-lg);
  background: rgb(var(--yc-call-surface));
  border: 1px solid rgb(var(--yc-on-rail) / 0.12);
  box-shadow: var(--yc-shadow-float);
  color: rgb(var(--yc-on-accent));
}
.yc-callmini__video {
  position: relative;
  width: 100%;
  height: 180px;
}
.yc-callmini__strip {
  display: flex;
  height: var(--yc-callmini-strip);
  align-items: center;
  gap: 4px;
  padding-inline: 16px 8px;
  font-size: var(--yc-fs-sm);
}
.yc-callmini__name {
  min-width: 0;
  min-width: 4.5rem;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 800;
}
.yc-call__time {
  flex: none;
}
.yc-callmini__actions {
  display: flex;
  flex: none;
  gap: 4px;
}
.yc-callmini .yc-btn {
  min-width: 36px;
  height: 36px;
  border-radius: 9999px;
  color: rgb(var(--yc-on-accent));
}
.yc-callmini .yc-btn:hover:not(:disabled) {
  background: rgb(var(--yc-on-rail) / 0.16);
  color: rgb(var(--yc-on-accent));
}
.yc-callmini .yc-btn--off {
  background: rgb(var(--yc-on-rail) / 0.16);
}
@media (pointer: coarse) {
  .yc-callmini .yc-btn {
    min-width: 44px;
    height: 44px;
  }
}
@media (max-width: 767px) {
  .yc-callmini {
    width: min(320px, calc(100vw - 32px));
  }
  .yc-callmini__video {
    height: 136px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .yc-callmini .yc-btn {
    transition: none;
  }
}
</style>

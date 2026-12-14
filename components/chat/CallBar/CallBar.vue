<template>
  <div class="yc-callbar" role="toolbar" :aria-label="label || chatT('callControls')">
    <div class="yc-call__timer">
      <span class="yc-call__time" role="timer" aria-live="off">{{ duration }}</span>
      <span v-if="participants" class="yc-call__people" role="img" :aria-label="participantsLabel">
        <i class="yi yi-user" aria-hidden="true"></i>
        <bdi>{{ participants }}</bdi>
      </span>
    </div>
    <div class="yc-call__bar"><slot></slot></div>
  </div>
</template>

<script>
export default { name: 'y-chat-call-bar' };
</script>

<script setup>
import { chatT } from '../utils';

defineProps({
  label: { type: String, default: '' },
  duration: { type: String, default: '' },
  participantsLabel: { type: String, default: '' },
  participants: { type: Number, default: 0 },
});
</script>

<style>
.yc-callbar {
  display: inline-flex;
  max-width: 100%;
  align-items: center;
  gap: 16px;
  border-radius: 9999px;
  background: rgb(var(--yc-call-surface));
  padding: 8px;
  box-shadow: var(--yc-shadow-float);
  color: rgb(var(--yc-on-accent));
}
.yc-call__timer {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  padding-inline: 12px 4px;
  font-size: var(--yc-fs-sm);
}
.yc-call__time {
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}
.yc-call__people {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: rgb(var(--yc-on-rail) / 0.72);
}
.yc-call__bar {
  display: flex;
  align-items: center;
  gap: 8px;
}
.yc-callbar .yc-btn {
  min-width: 36px;
  height: 36px;
  border-radius: 9999px;
  background: rgb(var(--yc-on-rail) / 0.08);
  color: rgb(var(--yc-on-accent));
}
.yc-callbar .yc-btn:hover:not(:disabled):not([aria-disabled='true']) {
  background: rgb(var(--yc-on-rail) / 0.16);
  color: rgb(var(--yc-on-accent));
}
.yc-callbar .yc-btn--off {
  background: rgb(255 255 255 / 0.16);
}
.yc-callbar .yc-btn--decline {
  background: rgb(var(--yc-call-decline));
}
@media (pointer: coarse) {
  .yc-callbar .yc-btn {
    min-width: 44px;
    height: 44px;
  }
}
@media (max-width: 479px) {
  .yc-callbar {
    flex-direction: column;
    border-radius: var(--yc-r-xl);
  }
  .yc-call__timer {
    padding-inline: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .yc-callbar .yc-btn {
    transition: none;
  }
}
</style>

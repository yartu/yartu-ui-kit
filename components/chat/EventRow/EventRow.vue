<template>
  <div class="yc-ev" :class="`yc-ev--${variant}`">
    <span class="yc-ev__icon" aria-hidden="true"><y-chat-call-glyph v-if="variant === 'declined' && !icon" /><i v-else :class="iconClass"></i></span>
    <div class="yc-ev__body">
      <span class="yc-ev__line"><span class="yc-ev__text"><slot></slot></span><span v-if="meta" class="yc-ev__meta"> · <bdi>{{ meta }}</bdi></span></span>
      <slot name="actions"></slot>
    </div>
    <time v-if="time" class="yc-ev__time"><bdi>{{ time }}</bdi></time>
  </div>
</template>

<script>
export default { name: 'y-chat-event-row' };
</script>

<script setup>
import { computed } from 'vue';
import YChatCallGlyph from '../CallGlyph/CallGlyph.vue';

const props = defineProps({
  variant: { type: String, default: 'info' },
  icon: { type: String, default: '' },
  time: { type: String, default: '' },
  meta: { type: String, default: '' },
});
const defaults = {
  info: 'yi yi-info',
  join: 'yi yi-add-user',
  leave: 'yi yi-remove-user',
  call: 'yi yi-phone',
  video: 'yi yi-video',
  'missed-call': 'yi yi-phone',
  declined: 'yi yi-phone',
  meeting: 'yi yi-new-conference',
  security: 'yi yi-lock',
};
const iconClass = computed(() => props.icon || defaults[props.variant] || defaults.info);
</script>

<style>
.yc-ev {
  display: flex;
  align-items: center;
  gap: var(--yc-gap);
  padding: 4px 20px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-sm);
  line-height: 20px;
}
.yc-ev__icon {
  display: inline-flex;
  width: var(--yc-avatar);
  flex: none;
  align-items: center;
  justify-content: center;
  font-size: var(--yc-fs-md);
}
.yc-ev__body {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 8px;
}
.yc-ev__line {
  min-width: 0;
}
.yc-ev__text b,
.yc-ev__text strong {
  color: rgb(var(--yc-text-2));
}
.yc-ev__time {
  flex: none;
  font-size: var(--yc-fs-xs);
  font-variant-numeric: tabular-nums;
}
.yc-ev--call .yc-ev__icon,
.yc-ev--video .yc-ev__icon,
.yc-ev--meeting .yc-ev__icon {
  color: rgb(var(--yc-call));
}
.yc-ev--missed-call .yc-ev__icon,
.yc-ev--declined .yc-ev__icon {
  color: rgb(var(--yc-danger));
}
.yc-ev--missed-call .yc-ev__text {
  color: rgb(var(--yc-danger));
}
.yc-ev--missed-call .yc-ev__icon i {
  transform: rotate(135deg);
  display: inline-block;
}
</style>

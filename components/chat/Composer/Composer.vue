<template>
  <div class="yc-comp" :class="{ 'yc-comp--fmt': formatOnMobile }">
    <y-chat-typing-indicator :names="typing" class="yc-comp__typing" />
    <div class="yc-comp__box" :class="{ 'yc-comp__box--disabled': disabled }">
      <slot name="strip"></slot>
      <div v-if="$slots.toolbar" class="yc-comp__toolbar"><slot name="toolbar"></slot></div>
      <div class="yc-comp__editor"><slot></slot></div>
      <div class="yc-comp__foot">
        <div class="yc-comp__tools"><slot name="tools"></slot></div>
        <slot name="hint"></slot>
        <button type="button" class="yc-comp__send yc-focus" :disabled="disabled || !canSend" :aria-label="sendLabel || chatT('send')" :title="sendLabel || chatT('send')" @click="$emit('send')">
          <i class="yi yi-message-send rtl:-scale-x-100" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default { name: 'y-chat-composer' };
</script>

<script setup>
import YChatTypingIndicator from '../TypingIndicator/TypingIndicator.vue';
import { chatT } from '../utils';

defineProps({
  typing: { type: Array, default: () => [] },
  canSend: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  sendLabel: { type: String, default: '' },
  formatOnMobile: { type: Boolean, default: false },
});
defineEmits(['send']);
</script>

<style>
.yc-comp {
  position: relative;
  flex: none;
  padding: 0 20px 14px;
}
.yc-comp__typing {
  min-height: 20px;
}
.yc-comp__box {
  border: 1px solid rgb(var(--y-grey-5));
  border-radius: var(--yc-r-lg);
  background: rgb(var(--yc-canvas));
  transition: border-color var(--yc-dur), box-shadow var(--yc-dur);
}
.yc-comp__box:hover {
  border-color: rgb(var(--yc-muted) / 0.6);
}
.yc-comp__box:focus-within {
  border-color: rgb(var(--yc-accent));
  box-shadow: 0 0 0 3px rgb(var(--yc-accent) / 0.18);
}
.yc-comp__box--disabled {
  opacity: 0.6;
  background: rgb(var(--yc-side));
}
.yc-comp__toolbar {
  border-bottom: 1px solid rgb(var(--yc-line));
  padding: 4px 6px;
}
.yc-comp__editor {
  max-height: 40vh;
  overflow-y: auto;
  padding: 10px 14px 4px;
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-md);
  line-height: 22px;
}
.yc-comp__foot {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px 6px;
}
.yc-comp__tools {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 1px;
}
.yc-comp__send {
  display: inline-flex;
  min-width: var(--yc-touch);
  height: max(32px, var(--yc-touch));
  align-items: center;
  justify-content: center;
  border-radius: var(--yc-r-md);
  background: rgb(var(--yc-accent-solid));
  color: rgb(var(--yc-on-accent));
  font-size: var(--yc-fs-lg);
  transition: opacity var(--yc-dur), transform 90ms, background-color var(--yc-dur);
}
.yc-comp__send:disabled {
  background: rgb(var(--yc-hover-strong));
  color: rgb(var(--yc-muted));
  cursor: not-allowed;
}
.yc-comp__send:hover:not(:disabled) {
  filter: brightness(0.9);
}
.yc-comp__send:active:not(:disabled) {
  transform: scale(0.94);
}
@media (max-width: 767px) {
  .yc-comp {
    padding: 0 10px 10px;
  }
  .yc-comp:not(.yc-comp--fmt) .yc-comp__toolbar {
    display: none;
  }
}
</style>

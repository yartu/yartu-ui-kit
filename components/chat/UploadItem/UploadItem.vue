<template>
  <div class="yc-upload" :class="{ 'yc-upload--error': error }" :role="error ? 'alert' : undefined">
    <div class="yc-upload__thumb">
      <slot name="thumb"><i class="yi yi-file" aria-hidden="true"></i></slot>
    </div>
    <div class="yc-upload__main">
      <p class="yc-upload__name" dir="auto">{{ name }}</p>
      <p v-if="error" class="yc-upload__caption yc-upload__caption--error"><bdi>{{ error }}</bdi></p>
      <template v-else>
        <p v-if="caption" class="yc-upload__caption"><bdi>{{ caption }}</bdi></p>
        <div
          v-if="progress !== null"
          class="yc-upload__bar"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-valuenow="Math.round(progress)"
          :aria-label="`${chatT('uploading')} ${name}`"
        >
          <span :style="{ width: `${progress}%` }"></span>
        </div>
      </template>
    </div>
    <div v-if="$slots.actions" class="yc-upload__actions"><slot name="actions"></slot></div>
  </div>
</template>

<script>
export default { name: 'y-chat-upload-item' };
</script>

<script setup>
import { chatT } from '../utils';

defineProps({
  name: { type: String, required: true },
  caption: { type: String, default: '' },
  progress: { type: Number, default: null },
  error: { type: String, default: '' },
});
</script>

<style>
.yc-upload {
  display: flex;
  min-height: 52px;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  border: 1px solid rgb(var(--yc-line));
  border-radius: var(--yc-r-md);
  background: rgb(var(--yc-raised));
}
.yc-upload--error {
  border-color: rgb(var(--yc-danger) / 0.5);
  background: rgb(var(--yc-danger) / 0.06);
}
.yc-upload__thumb {
  display: flex;
  width: 38px;
  height: 38px;
  flex: none;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: var(--yc-r-sm);
  background: rgb(var(--yc-hover-strong));
  color: rgb(var(--yc-muted));
  font-size: var(--yc-icon-md);
}
.yc-upload__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.yc-upload__main {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 2px;
}
.yc-upload__name {
  margin: 0;
  overflow: hidden;
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-base);
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.yc-upload__caption {
  margin: 0;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
  font-variant-numeric: tabular-nums;
}
.yc-upload__caption--error {
  color: rgb(var(--yc-danger));
  font-weight: 600;
}
.yc-upload__bar {
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: rgb(var(--yc-hover-strong));
}
.yc-upload__bar span {
  display: block;
  height: 100%;
  border-radius: 2px;
  background: rgb(var(--yc-accent));
  transition: width 200ms var(--yc-ease);
}
.yc-upload__actions {
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
}
@media (prefers-reduced-motion: reduce) {
  .yc-upload__bar span {
    transition: none;
  }
}
</style>

<template>
  <div class="yc-file">
    <span class="yc-file__icon" :class="`yc-file__icon--${type}`" aria-hidden="true"><i :class="iconClass"></i></span>
    <span class="yc-file__text">
      <span class="yc-file__name" :title="name" dir="auto">{{ name }}</span>
      <span class="yc-file__meta">{{ meta }}</span>
    </span>
    <span class="yc-file__actions"><slot name="actions"></slot></span>
  </div>
</template>

<script>
export default { name: 'y-chat-file-card' };
</script>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  name: { type: String, required: true },
  meta: { type: String, default: '' },
  type: { type: String, default: 'file' },
});
const iconClass = computed(() => ({ image: 'yi yi-image', video: 'yi yi-video', drive: 'yi yi-drive', audio: 'yi yi-volume-up' })[props.type] || 'yi yi-file');
</script>

<style>
.yc-file {
  display: inline-flex;
  max-width: min(100%, 360px);
  min-width: 240px;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
  border: 1px solid rgb(var(--yc-line));
  border-radius: var(--yc-r-lg);
  background: rgb(var(--yc-raised));
  padding: 8px 10px;
}
.yc-file__icon {
  display: inline-flex;
  width: 36px;
  height: 36px;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: var(--yc-r-md);
  background: rgb(var(--yc-accent) / 0.12);
  color: rgb(var(--yc-accent));
  font-size: var(--yc-fs-xl);
}
.yc-file__icon--drive {
  background: rgb(var(--y-green) / 0.14);
  color: rgb(var(--y-green));
}
.yc-file__icon--video,
.yc-file__icon--audio {
  background: rgb(var(--y-violet) / 0.14);
  color: rgb(var(--y-violet));
}
.yc-file__text {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
}
.yc-file__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-base);
  font-weight: 700;
  line-height: 20px;
}
.yc-file__meta {
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
}
.yc-file__actions {
  display: inline-flex;
  flex: none;
}
</style>

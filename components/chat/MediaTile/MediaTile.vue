<template>
  <button type="button" class="yc-media yc-focus" :style="{ aspectRatio: ratio }" :aria-label="label" @click="$emit('open')">
    <img :src="src" alt="" loading="lazy" />
    <span v-if="video" class="yc-media__play" aria-hidden="true"><i class="yi yi-play"></i></span>
    <span v-if="caption" class="yc-media__cap">{{ caption }}</span>
  </button>
</template>

<script>
export default { name: 'y-chat-media-tile' };
</script>

<script setup>
defineProps({
  src: { type: String, required: true },
  label: { type: String, default: '' },
  caption: { type: String, default: '' },
  video: { type: Boolean, default: false },
  ratio: { type: String, default: '16 / 10' },
});
defineEmits(['open']);
</script>

<style>
.yc-media {
  position: relative;
  display: block;
  width: min(100%, 360px);
  margin-top: 6px;
  overflow: hidden;
  border: 1px solid rgb(var(--yc-line));
  border-radius: var(--yc-r-lg);
  background: rgb(var(--yc-side));
}
.yc-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 300ms var(--yc-ease);
}
.yc-media:hover img {
  transform: scale(1.02);
}
.yc-media__play {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(0 0 0 / 0.18);
  color: rgb(var(--yc-on-accent));
  font-size: var(--yc-icon-xl);
}
.yc-media__cap {
  position: absolute;
  inset-inline: 0;
  inset-block-end: 0;
  background: linear-gradient(transparent, rgb(0 0 0 / 0.6));
  padding: 16px 10px 6px;
  color: rgb(var(--yc-on-accent));
  font-size: var(--yc-fs-xs);
  text-align: start;
}
</style>

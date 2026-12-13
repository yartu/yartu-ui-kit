<template>
  <span class="yc-avatar" :style="{ '--yc-a': px }">
    <span class="yc-avatar__face" :class="{ 'yc-avatar__face--round': shape === 'circle' }" :style="faceStyle">
      <img v-if="src && !failed" :src="src" alt="" draggable="false" @error="failed = true" />
      <i v-else-if="icon" :class="icon" aria-hidden="true"></i>
      <span v-else aria-hidden="true">{{ text }}</span>
    </span>
    <y-chat-presence v-if="status" :status="status" :size="dot" class="yc-avatar__dot" />
  </span>
</template>

<script>
export default { name: 'y-chat-avatar' };
</script>

<script setup>
import { computed, ref, watch } from 'vue';
import YChatPresence from '../Presence/Presence.vue';
import { initialsOf, seedColors, seedIndex } from '../utils';

const props = defineProps({
  name: { type: String, default: '' },
  src: { type: String, default: '' },
  icon: { type: String, default: '' },
  seed: { type: String, default: '' },
  size: { type: String, default: 'md' },
  shape: { type: String, default: 'rounded' },
  status: { type: String, default: '' },
});
const failed = ref(false);
watch(() => props.src, () => (failed.value = false));
const sizes = { xs: '20px', sm: '28px', md: 'var(--yc-avatar)', lg: '48px', xl: '72px', '2xl': '96px' };
const px = computed(() => sizes[props.size] || props.size);
const dot = computed(() => ({ xs: 7, sm: 9, md: 11, lg: 13, xl: 16, '2xl': 18 })[props.size] || 11);
const text = computed(() => initialsOf(props.name));
const faceStyle = computed(() => ({
  backgroundColor: `rgb(${seedColors[seedIndex(props.seed || props.name)]})`,
}));
</script>

<style>
.yc-avatar {
  position: relative;
  display: inline-flex;
  flex: none;
  width: var(--yc-a);
  height: var(--yc-a);
}
.yc-avatar__face {
  display: inline-flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: min(var(--yc-avatar-r), 28%);
  background-image: linear-gradient(rgb(0 0 0 / 0.14), rgb(0 0 0 / 0.14));
  color: #fff;
  font-size: calc(var(--yc-a) * 0.4);
  font-weight: 700;
  line-height: 1;
  user-select: none;
}
.yc-avatar__face--round {
  border-radius: 9999px;
}
.yc-avatar__face img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: rgb(var(--yc-side));
}
.yc-avatar__face i {
  font-size: calc(var(--yc-a) * 0.5);
}
.yc-avatar__dot {
  position: absolute;
  inset-block-end: -2px;
  inset-inline-end: -2px;
}
</style>

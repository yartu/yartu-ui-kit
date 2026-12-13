<template>
  <a class="yc-link yc-focus" :href="safeHref" target="_blank" rel="noopener noreferrer nofollow">
    <img v-if="image" :src="image" alt="" class="yc-link__img" loading="lazy" />
    <span class="yc-link__text">
      <span class="yc-link__site">{{ site }}</span>
      <span class="yc-link__title" dir="auto">{{ title }}</span>
      <span v-if="description" class="yc-link__desc" dir="auto">{{ description }}</span>
    </span>
  </a>
</template>

<script>
export default { name: 'y-chat-link-card' };
</script>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  href: { type: String, required: true },
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  site: { type: String, default: '' },
  image: { type: String, default: '' },
});
const safeHref = computed(() => (/^(https?:|mailto:)/i.test(props.href.trim()) ? props.href : '#'));
</script>

<style>
.yc-link {
  display: flex;
  max-width: 420px;
  margin-top: 6px;
  overflow: hidden;
  border: 1px solid rgb(var(--yc-line));
  border-inline-start: 3px solid rgb(var(--yc-accent));
  border-radius: var(--yc-r-md);
  background: rgb(var(--yc-raised));
  text-decoration: none;
  transition: background-color var(--yc-dur);
}
.yc-link:hover {
  background: rgb(var(--yc-hover));
}
.yc-link__img {
  width: 96px;
  flex: none;
  object-fit: cover;
}
.yc-link__text {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
  padding: 8px 12px;
}
.yc-link__site {
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xs);
}
.yc-link__title {
  color: rgb(var(--yc-accent));
  font-size: var(--yc-fs-base);
  font-weight: 700;
  line-height: 20px;
}
.yc-link__desc {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  color: rgb(var(--yc-text-2));
  font-size: var(--yc-fs-sm);
  line-height: 18px;
}
</style>

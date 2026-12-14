<template>
  <div class="yc-empty">
    <svg class="yc-empty__art" :class="`yc-empty__art--${tone}`" viewBox="0 0 160 120" aria-hidden="true">
      <rect x="22" y="22" width="84" height="56" rx="14" fill="rgb(var(--yc-accent) / 0.14)" />
      <path d="M44 78v16l18-16z" fill="rgb(var(--yc-accent) / 0.14)" />
      <rect x="40" y="38" width="48" height="6" rx="3" fill="rgb(var(--yc-accent))" />
      <rect x="40" y="52" width="30" height="6" rx="3" fill="rgb(var(--yc-accent) / 0.5)" />
      <rect x="70" y="48" width="68" height="46" rx="14" fill="rgb(var(--yc-hover-strong))" />
      <path d="M118 94v14l-16-14z" fill="rgb(var(--yc-hover-strong))" />
      <rect x="86" y="62" width="36" height="6" rx="3" fill="rgb(var(--yc-muted) / 0.6)" />
      <rect x="86" y="74" width="24" height="6" rx="3" fill="rgb(var(--yc-muted) / 0.35)" />
    </svg>
    <span v-if="tone !== 'default'" class="yc-empty__glyph" :class="`yc-empty__glyph--${tone}`" aria-hidden="true"><i class="yi" :class="glyphs[tone]"></i></span>
    <component :is="`h${level}`" class="yc-empty__title">{{ title }}</component>
    <p v-if="description" class="yc-empty__desc">{{ description }}</p>
    <div class="yc-empty__actions"><slot></slot></div>
  </div>
</template>

<script>
export default { name: 'y-chat-empty-state' };
</script>

<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  level: { type: Number, default: 2 },
  tone: { type: String, default: 'default', validator: (v) => ['default', 'search', 'error', 'lock', 'offline'].includes(v) },
});
const glyphs = { search: 'yi-search', error: 'yi-alert', lock: 'yi-lock', offline: 'yi-error' };
</script>

<style>
.yc-empty {
  display: flex;
  min-height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 32px 24px;
  text-align: center;
}
.yc-empty__art {
  width: 160px;
  height: 120px;
  margin-bottom: 8px;
}
.yc-empty__art--search,
.yc-empty__art--error,
.yc-empty__art--lock,
.yc-empty__art--offline {
  height: 96px;
  margin-bottom: 0;
  mask-image: linear-gradient(#000 70%, transparent);
}
.yc-empty__glyph {
  display: flex;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  margin-top: -28px;
  margin-bottom: 8px;
  border: 3px solid rgb(var(--yc-canvas));
  border-radius: 50%;
  background: rgb(var(--yc-hover-strong));
  color: rgb(var(--yc-text-2));
  font-size: var(--yc-icon-md);
}
.yc-empty__glyph--error,
.yc-empty__glyph--offline {
  background: rgb(var(--yc-danger) / 0.14);
  color: rgb(var(--yc-danger));
}
.yc-empty__glyph--lock {
  background: rgb(var(--yc-mention) / 0.2);
  color: rgb(var(--yc-text));
}
.yc-empty__glyph--search {
  background: rgb(var(--yc-accent) / 0.14);
  color: rgb(var(--yc-accent));
}
.yc-empty__title {
  margin: 0;
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-xl);
  font-weight: 800;
  text-wrap: balance;
}
.yc-empty__desc {
  max-width: 340px;
  margin: 0;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-base);
  line-height: 20px;
  text-wrap: pretty;
}
.yc-empty__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
}
.yc-empty__actions:empty {
  display: none;
}
</style>

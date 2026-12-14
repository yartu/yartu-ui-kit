<template>
  <header class="yc-rh">
    <y-chat-icon-button v-if="back" class="yc-rh__back" icon="yi yi-chevron-left rtl:-scale-x-100" :label="chatT('back')" @click="$emit('back')" />
    <slot name="leading">
      <span v-if="kind === 'channel' || kind === 'private'" class="yc-rh__glyph" aria-hidden="true">
        <i v-if="kind === 'private'" class="yi yi-lock"></i>
        <template v-else>#</template>
      </span>
      <y-chat-avatar v-else :name="title" :src="avatarSrc" :status="status" size="sm" />
    </slot>
    <div class="yc-rh__titles">
      <slot name="title"><h2 class="yc-rh__title" dir="auto">{{ title }}</h2></slot>
      <slot name="title-extra"></slot>
      <slot name="topic"><button v-if="topic" type="button" class="yc-rh__topic yc-focus" :title="topic" dir="auto" @click="$emit('topic')">{{ topic }}</button></slot>
    </div>
    <div class="yc-rh__end">
      <div v-if="$slots.members" class="yc-rh__members"><slot name="members"></slot></div>
      <div v-if="$slots.calls" class="yc-rh__calls"><slot name="calls"></slot></div>
      <slot name="actions"></slot>
    </div>
  </header>
</template>

<script>
export default { name: 'y-chat-room-header' };
</script>

<script setup>
import YChatAvatar from '../Avatar/Avatar.vue';
import YChatIconButton from '../IconButton/IconButton.vue';
import { chatT } from '../utils';

defineProps({
  title: { type: String, required: true },
  topic: { type: String, default: '' },
  kind: { type: String, default: 'channel' },
  avatarSrc: { type: String, default: '' },
  status: { type: String, default: '' },
  back: { type: Boolean, default: false },
});
defineEmits(['back', 'topic']);
</script>

<style>
.yc-rh {
  display: flex;
  min-height: var(--yc-header-h);
  flex: none;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid rgb(var(--yc-line));
  background: rgb(var(--yc-canvas));
  padding-inline: 16px 12px;
}
.yc-rh__glyph {
  display: inline-flex;
  width: 28px;
  flex: none;
  align-items: center;
  justify-content: center;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-xl);
  font-weight: 600;
}
.yc-rh__titles {
  display: flex;
  min-width: 0;
  flex: 1;
  align-items: baseline;
  gap: 10px;
}
.yc-rh__title {
  margin: 0;
  flex: none;
  max-width: 55%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgb(var(--yc-text));
  font-size: var(--yc-fs-lg);
  font-weight: 800;
  line-height: 24px;
}
.yc-rh__topic {
  min-width: 0;
  overflow: hidden;
  border-radius: var(--yc-r-sm);
  padding: 0 6px;
  color: rgb(var(--yc-muted));
  font-size: var(--yc-fs-sm);
  text-align: start;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.yc-rh__topic:hover {
  background: rgb(var(--yc-hover-strong));
}
.yc-rh__end {
  display: flex;
  flex: none;
  align-items: center;
  gap: 2px;
}
.yc-rh__members {
  display: flex;
  align-items: center;
}
.yc-rh__people {
  display: inline-flex;
  height: 32px;
  align-items: center;
  gap: 8px;
  border-radius: 9999px;
  padding-inline: 8px;
  color: rgb(var(--yc-text-2));
  transition: background-color var(--yc-dur);
}
.yc-rh__people:hover {
  background: rgb(var(--yc-hover-strong));
}
.yc-rh__calls {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-inline: 4px;
  padding-inline: 8px;
  border-inline: 1px solid rgb(var(--yc-line));
}
.yc-rh__calls .yc-btn[aria-disabled='true'] {
  background: rgb(var(--yc-hover-strong));
  opacity: 0.6;
}
@media (max-width: 767px) {
  .yc-rh__members {
    display: none;
  }
  .yc-rh__calls {
    margin-inline: 0;
    padding-inline: 4px;
    border-inline: 0;
  }
  .yc-rh {
    padding-inline: 8px;
  }
  .yc-rh__titles {
    flex-direction: column;
    gap: 0;
  }
  .yc-rh__title {
    max-width: 100%;
    font-size: var(--yc-fs-md);
    line-height: 20px;
  }
  .yc-rh__topic {
    max-width: 100%;
    padding: 0 0;
    font-size: var(--yc-fs-xs);
    line-height: 16px;
  }
}
@media (max-width: 359px) {
  .yc-rh {
    gap: 4px;
    padding-inline: 4px;
  }
  .yc-rh > :is(.yc-avatar, .yc-rh__glyph) {
    display: none;
  }
  .yc-rh .yc-btn {
    min-width: 36px;
    height: 36px;
  }
}
@media (min-width: 768px) {
  .yc-rh__back {
    display: none;
  }
}
</style>

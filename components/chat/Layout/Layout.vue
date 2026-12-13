<template>
  <div class="yc-root yc-layout" :class="{ 'yc-layout--room': stage === 'room', 'yc-layout--panel': panelOpen, 'yc-layout--collapsed': collapsed }" :data-yc-density="density">
    <div v-if="$slots.rail && showRail" class="yc-layout__rail"><slot name="rail"></slot></div>
    <div class="yc-layout__side" :inert="collapsed || undefined"><slot name="sidebar"></slot></div>
    <main class="yc-layout__main"><slot></slot></main>
    <transition name="yc-slide">
      <div v-if="panelOpen" class="yc-layout__panel"><slot name="panel"></slot></div>
    </transition>
    <div v-if="$slots.tabs" class="yc-layout__tabs"><slot name="tabs"></slot></div>
    <slot name="overlay"></slot>
  </div>
</template>

<script>
export default { name: 'y-chat-layout' };
</script>

<script setup>
defineProps({
  stage: { type: String, default: 'list' },
  panelOpen: { type: Boolean, default: false },
  showRail: { type: Boolean, default: true },
  collapsed: { type: Boolean, default: false },
  density: { type: String, default: 'comfortable' },
});
</script>

<style>
.yc-layout {
  position: relative;
  display: flex;
  min-height: 0;
  height: 100%;
  width: 100%;
  overflow: hidden;
}
.yc-layout__rail {
  display: none;
  flex: none;
}
.yc-layout__side {
  display: flex;
  width: 100%;
  flex: none;
  min-height: 0;
}
.yc-layout__main {
  display: none;
  min-width: 0;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  background: rgb(var(--yc-canvas));
}
.yc-layout--room .yc-layout__side {
  display: none;
}
.yc-layout--room .yc-layout__main {
  display: flex;
}
.yc-layout__panel {
  position: absolute;
  inset: 0;
  z-index: 20;
  background: rgb(var(--yc-canvas));
}
.yc-layout__tabs {
  position: absolute;
  inset-inline: 0;
  inset-block-end: 0;
  z-index: 10;
}
.yc-layout--room .yc-layout__tabs {
  display: none;
}
@media (min-width: 768px) {
  .yc-layout__rail {
    display: flex;
  }
  .yc-layout__side {
    width: var(--yc-side-w);
    overflow: hidden;
    transition: width 240ms var(--yc-ease);
  }
  .yc-layout--collapsed .yc-layout__side {
    width: 0;
  }
  .yc-layout--room .yc-layout__side {
    display: flex;
  }
  .yc-layout__main {
    display: flex;
  }
  .yc-layout__panel {
    inset-inline-start: auto;
    width: var(--yc-panel-w);
    border-inline-start: 1px solid rgb(var(--yc-line));
    box-shadow: var(--yc-shadow-pop);
  }
  .yc-layout__tabs {
    display: none;
  }
}
@media (min-width: 1280px) {
  .yc-layout__panel {
    position: static;
    flex: none;
    box-shadow: none;
  }
}
</style>

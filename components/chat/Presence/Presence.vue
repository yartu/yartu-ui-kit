<template>
  <span class="yc-presence" :class="`yc-presence--${status}`" :style="{ '--yc-p': size + 'px' }" role="img" :aria-label="text"></span>
</template>

<script>
export default { name: 'y-chat-presence' };
</script>

<script setup>
import { computed } from 'vue';
import { chatT } from '../utils';

const props = defineProps({
  status: { type: String, default: 'online' },
  size: { type: Number, default: 10 },
});
const text = computed(() => chatT(props.status));
</script>

<style>
.yc-presence {
  display: inline-block;
  flex: none;
  width: var(--yc-p);
  height: var(--yc-p);
  border-radius: 9999px;
  background: rgb(var(--yc-offline));
  box-shadow: 0 0 0 2px rgb(var(--yc-ring, var(--yc-canvas)));
}
.yc-presence--online {
  background: rgb(var(--yc-online));
}
.yc-presence--away {
  background: rgb(var(--yc-away));
}
.yc-presence--busy {
  background: rgb(var(--yc-busy));
}
.yc-presence--offline {
  background: rgb(var(--yc-ring, var(--yc-canvas)));
  box-shadow: 0 0 0 2px rgb(var(--yc-offline)) inset, 0 0 0 2px rgb(var(--yc-ring, var(--yc-canvas)));
}
</style>

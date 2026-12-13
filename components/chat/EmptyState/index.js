import EmptyState from "./EmptyState.vue";

const _EmptyState = {
  install(Vue) {
    Vue.component(EmptyState.name, EmptyState);
  }
};

export default _EmptyState;

export { EmptyState };

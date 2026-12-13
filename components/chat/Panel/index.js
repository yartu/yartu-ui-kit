import Panel from "./Panel.vue";

const _Panel = {
  install(Vue) {
    Vue.component(Panel.name, Panel);
  }
};

export default _Panel;

export { Panel };

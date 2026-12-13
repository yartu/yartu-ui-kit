import Layout from "./Layout.vue";

const _Layout = {
  install(Vue) {
    Vue.component(Layout.name, Layout);
  }
};

export default _Layout;

export { Layout };

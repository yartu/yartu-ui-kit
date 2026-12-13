import Sidebar from "./Sidebar.vue";

const _Sidebar = {
  install(Vue) {
    Vue.component(Sidebar.name, Sidebar);
  }
};

export default _Sidebar;

export { Sidebar };

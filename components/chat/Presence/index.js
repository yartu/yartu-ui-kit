import Presence from "./Presence.vue";

const _Presence = {
  install(Vue) {
    Vue.component(Presence.name, Presence);
  }
};

export default _Presence;

export { Presence };

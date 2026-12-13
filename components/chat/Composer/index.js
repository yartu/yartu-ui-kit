import Composer from "./Composer.vue";

const _Composer = {
  install(Vue) {
    Vue.component(Composer.name, Composer);
  }
};

export default _Composer;

export { Composer };

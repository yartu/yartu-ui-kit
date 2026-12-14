import Banner from "./Banner.vue";

const _Banner = {
  install(Vue) {
    Vue.component(Banner.name, Banner);
  }
};

export default _Banner;

export { Banner };

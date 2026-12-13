import CallCard from "./CallCard.vue";

const _CallCard = {
  install(Vue) {
    Vue.component(CallCard.name, CallCard);
  }
};

export default _CallCard;

export { CallCard };

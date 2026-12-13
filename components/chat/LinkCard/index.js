import LinkCard from "./LinkCard.vue";

const _LinkCard = {
  install(Vue) {
    Vue.component(LinkCard.name, LinkCard);
  }
};

export default _LinkCard;

export { LinkCard };

import MeetingCard from "./MeetingCard.vue";

const _MeetingCard = {
  install(Vue) {
    Vue.component(MeetingCard.name, MeetingCard);
  }
};

export default _MeetingCard;

export { MeetingCard };

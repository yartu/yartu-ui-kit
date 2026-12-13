import MessageActions from "./MessageActions.vue";

const _MessageActions = {
  install(Vue) {
    Vue.component(MessageActions.name, MessageActions);
  }
};

export default _MessageActions;

export { MessageActions };

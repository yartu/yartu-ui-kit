import Message from "./Message.vue";

const _Message = {
  install(Vue) {
    Vue.component(Message.name, Message);
  }
};

export default _Message;

export { Message };

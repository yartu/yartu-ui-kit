import FileCard from "./FileCard.vue";

const _FileCard = {
  install(Vue) {
    Vue.component(FileCard.name, FileCard);
  }
};

export default _FileCard;

export { FileCard };

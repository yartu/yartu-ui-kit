import SearchField from "./SearchField.vue";

const _SearchField = {
  install(Vue) {
    Vue.component(SearchField.name, SearchField);
  }
};

export default _SearchField;

export { SearchField };

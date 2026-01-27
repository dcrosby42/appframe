import ActivityBase from "./activity-base.js";

export default class SearchActivity extends ActivityBase {
  id = "search";
  label = "Search";
  placeholderLetter = "S";
  keyboardMeta = "2";

  constructor(store) {
    super(store);
  }

  template() {
    const state = this.store.value;
    return `<div><h2>Search! ct=${state.counter}</h2></div>`;
  }

  on_click(e) {
    console.log("SearchActivity: click!", e);
  }
}

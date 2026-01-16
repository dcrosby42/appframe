// Plugin
// * meta
// *   id
// *   name
// * construct()

// class Explorer {
//   constructor(api) {
//     this.api = api;
//   }
// }

const DefaultDemoState = {
  docs: [],
};

class DocDemo {
  constructor(api) {
    this.signalName = "doc-demo";
    this.api = api;
    // this.explorer = new Explorer(api);

    const self = this;
    this.store = reef.store(
      { ...DefaultDemoState },
      {
        setDocs(state, docs) {
          state.docs = docs;
        }
      },
      this.signalName,
    );


    const activities = [
      {
        id: "explorer",
        label: "Explorer",
        placeholderLetter: "E",
        keyboardMeta: "1",
      },
      {
        id: "search",
        label: "Search",
        placeholderLetter: "S",
        keyboardMeta: "2",
      },
    ];
    activities.forEach(a => this.api.addActivity(a));

    this.loadDocs();
  }

  // Load demo docs from local JSON.
  async loadDocs() {
    try {
      const response = await fetch('data/text-docs.json', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Failed to load docs (${response.status})`);
      }
      this.store.setDocs(await response.json());
    } catch (error) {
      this.api.sendError('Unable to load documents. Check the data file.', error);
    }
  }
}

export const plugin = {
  meta: {
    id: "doc-editor-demo",
    name: "Doc Editor",
  },
  load(api) {
    return new DocDemo(api);
  },
};

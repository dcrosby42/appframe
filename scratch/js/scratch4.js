// // Returns an object full of funcs bound to their owning instance "inst"
// function bindMethods(inst) {
//   Object.fromEntries(
//     Object.getOwnPropertyNames(Object.getPrototypeOf(inst))
//       .filter((name) => name !== 'constructor' && typeof inst[name] === 'function')
//       .map((name) => [name, inst[name].bind(inst)])
//   );
// }

// document.addEventListener("reef:signal", (e) => {
//   console.log("[reef:signal]", e);
// });

const { signal, store, render, component } = reef; // reef.js is globally imported 

// const H = {
//   tagAttr(tagName, attrs, ...items) {
//     // console.log(items);
//     // console.log(items.map(item => `<${tagName}>${item}</${tagName}>`));
//     return items.map(item => `<${tagName}>${item}</${tagName}>`).join("");
//   },
//   tag(tagName, ...items) {
//     return H.tagAttr(tagName, null, ...items);
//   }
// };

// const { tag } = H;

class UsersModule {
  constructor() {
    this.data = signal({
      users: [],
    });
  }

  initModule() {
    this.data.users = [
      { user_id: "dcrosby2", name: "David Crosby", },
      { user_id: "shawande", name: "Shawn Anderson", },
    ];
  }

  template() {
    const userNames = this.data.users.map(u => u.name);
    return `
      <h2>Users</h2>
      <ul>
        ${userNames.map(n => `<li>${n}</li>`).join("\n")}
      </ul>
    `;
  }
}

class LogsModule {
  constructor() {
    this.data = signal({
      entries: [],
    });
  }

  initModule() {
    this.data.entries = [
      "App has started.",
      "Things have happened."
    ];

    let i = 0;
    const iid = setInterval(() => {
      i += 1;
      this.data.entries.push(`Fake entry ${i} - ${new Date()}`);
    }, 1000);
  }

  template() {
    return `
      <h2>Logs!</h2>
      <pre>${this.data.entries.join("\n")}</pre>
    `;
  }
}

// --------------------------------------

const appState = signal({

});

const usersModule = new UsersModule();
usersModule.initModule();

const logsModule = new LogsModule();
logsModule.initModule();

// App framing:
const appTemplate = () => `
  <h1>App</h1>
  <hr>
  <div id="section1"><em>(loading...)</em></div>
  <hr>
  <div id="section2"><em>(loading...)</em></div>
  <hr>
`;

render("#app", appTemplate());
// component("#app", appTemplate);

// render("#section1", usersModule.template());
component("#section1", usersModule.template.bind(usersModule), usersModule);

// render("#logs", logsModule.template());
component("#section2", logsModule.template.bind(logsModule));


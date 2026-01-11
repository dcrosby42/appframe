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
import scomponent from "./scomponent.js";

// ---------------------------------------------------------------------------
// Tag Helpers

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

// ---------------------------------------------------------------------------
// appframe-surface - custom html element

customElements.define("appframe-surface", class extends HTMLElement {
  constructor() {
    super();
    this.surfaceId = null;
  }

  connectedCallback() {
    this.surfaceId = this.surfaceId || this.dataset.id || crypto.randomUUID();
    this._emit("appframe:element-connected", { surfaceId: this.surfaceId });
  }

  disconnectedCallback() {
    this._emit("appframe:element-disconnected", { surfaceId: this.surfaceId });
  }

  _emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, {
      bubbles: true,
      cancelable: true,
      detail,
    }));
  }
});



class UsersModule {
  constructor() {
    this.data = signal({
      users: [],
    }, 'users');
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
    this.signalId = "der_logz";
    this.data = signal({
      entries: [],
    }, this.signalId);
  }

  initModule() {
    // initial content
    this.data.entries = [
      "App has started.",
      "Things have happened."
    ];

    // 1. Bind our signal to rendering udpates on a Surface.
    // 2. Bind event handlers to the Surface
    const selector = "#section2";
    scomponent(selector, this.template.bind(this), {
      signals: [this.signalId],
      domEvents: {
        click: (e) => {
          console.log("LOG CLICK!");
        },
      }
    });

    // fakeout: generate a series of delayed async events that update the log content over time
    let i = 0;
    let iid = setInterval(() => {
      i += 1;
      this.data.entries.push(`Fake entry ${i} - ${new Date()}`);
      if (i >= 10) {
        clearInterval(iid);
      }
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

const usersModule = new UsersModule();
usersModule.initModule();

const logsModule = new LogsModule();
logsModule.initModule();

const app = signal({
  visibleSections: ["section1", "section2"],
}, 'app');

// App framing:
const appTemplate = () => {
  let html = `<h1>App</h1>\n`;

  if (app.visibleSections.includes("section1")) {
    html += `<hr>\n`;
    html += `<appframe-surface id="section1"><em>(loading...)</em></appframe-surface>\n`;
  }

  if (app.visibleSections.includes("section2")) {
    html += `<hr>\n`;
    html += `<appframe-surface id="section2"><em>(loading...)</em></appframe-surface>\n`;
  }

  return html;
};

// Every 4 seconds, either add or remove section 2 from the app frame
setInterval(() => {
  const target = "section2";
  const i = app.visibleSections.indexOf(target);
  if (i >= 0) {
    // remove it
    app.visibleSections.splice(i, 1);
  } else {
    // add it back
    app.visibleSections.push(target);
  }
}, 4000);




render("#app", appTemplate());
component("#app", appTemplate, { signals: ['app'] });

scomponent("#section1", usersModule.template.bind(usersModule), { signals: ['users'] });


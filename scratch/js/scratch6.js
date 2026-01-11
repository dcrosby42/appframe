const { signal, store, render, component } = reef; // reef.js is globally imported 
import scomponent from "./scomponent2.js";
import { defineAppFrameSurface } from "./appframe-surface.js";
defineAppFrameSurface();


// --------------------------------------------------

class UsersModule {
  constructor() {
    this.signalId = "duh-userz";
    this.data = signal({
      users: [],
    }, this.signalId);
  }

  initModule() {
    this.data.users = [
      { user_id: "dcrosby2", name: "David Crosby", },
      { user_id: "shawande", name: "Shawn Anderson", },
    ];


    // 1. Bind our signal to rendering udpates on a Surface.
    // 2. Bind event handlers to the Surface
    // const selector = "[data-surface-id=section1]";
    const selector = ".herp";
    scomponent(selector, this.template.bind(this), {
      signals: [this.signalId],
      // handelrs: {
      //   click: (e) => {
      //     console.log("LOG CLICK!");
      //   },
      // }
    });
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
    // const selector = "[data-surface-id=section2]";
    const selector = ".derp";
    scomponent(selector, this.template.bind(this), {
      signals: [this.signalId],
      handelrs: {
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
    html += `<appframe-surface class="herp"><em>(1. loading...)</em></appframe-surface>\n`;
    // html += `<div reef-ignore class="herp"><em>(1. loading...)</em></div>\n`;
  }

  if (app.visibleSections.includes("section2")) {
    html += `<hr>\n`;
    // html += `<div reef-ignore class="derp"><em>(2. loading...)</em></div>\n`;
    html += `<appframe-surface reef-ignore class="derp"><em>(2. loading...)</em></appframe-surface>\n`;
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


component("#app", appTemplate, { signals: ['app'] });

usersModule.initModule();

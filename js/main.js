import { AppFrame } from "./appframe.js";
import { plugin as docDemoPlugin } from "./editor.plugin.js";

// Bootstrap the demo
document.addEventListener('DOMContentLoaded', () => {
  const appFrame = new AppFrame(".app");
  appFrame.addPlugin(docDemoPlugin);
});

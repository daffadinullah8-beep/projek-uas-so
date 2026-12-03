const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("noterraDesktop", {
  setHudMode(enabled) {
    ipcRenderer.send("noterra:set-hud-mode", enabled === true);
  },
  setHudIgnoreMouse(ignore) {
    ipcRenderer.send("noterra:set-hud-ignore-mouse", ignore === true);
  },
  onExitHud(callback) {
    if (typeof callback !== "function") return () => {};
    const listener = () => callback();
    ipcRenderer.on("noterra:exit-hud", listener);
    return () => ipcRenderer.removeListener("noterra:exit-hud", listener);
  }
});

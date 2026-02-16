const { app, BrowserWindow, globalShortcut } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 500,
    webPreferences: {
      contextIsolation: true
    }
  });

  win.loadFile("index.html");
}

app.whenReady().then(() => {
  createWindow();

  const shortcut = "Control+Shift+Y";
  const registered = globalShortcut.register(shortcut, () => {
    console.log("Global shortcut pressed: Control+Shift+Y");
  });

  if (!registered) {
    console.error("Failed to register global shortcut:", shortcut);
  } else {
    console.log("Registered global shortcut:", shortcut);
  }

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});

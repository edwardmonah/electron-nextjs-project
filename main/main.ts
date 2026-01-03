import { app, BrowserWindow } from "electron"
import serve from "electron-serve"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const appServe = app.isPackaged
  ? serve({
      directory: join(__dirname, "../out"),
    })
  : null

const createWindow = (): void => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: join(__dirname, "preload.js"),
    },
  })

  if (app.isPackaged) {
    appServe!(win).then(() => {
      win.loadURL("app://-")
    })
  } else {
    win.loadURL("http://localhost:3000")
    win.webContents.openDevTools()

    win.webContents.on("did-fail-load", () => {
      win.webContents.reloadIgnoringCache()
    })
  }
}

app.whenReady().then(createWindow)

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit()
  }
})

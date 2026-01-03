import { contextBridge, ipcRenderer, IpcRendererEvent } from "electron";

type Callback = (event: IpcRendererEvent, ...args: any[]) => void;

contextBridge.exposeInMainWorld("electronAPI", {
  on: (channel: string, callback: Callback): void => {
    ipcRenderer.on(channel, callback);
  },
  send: (channel: string, args?: any): void => {
    ipcRenderer.send(channel, args);
  },
})

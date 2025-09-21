const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('spotify', {
	getSong: () => ipcRenderer.invoke('get-song'),
	startOAuth: () => ipcRenderer.invoke('start-oauth'),
	completeOAuth: (code) => ipcRenderer.invoke('complete-oauth', code),
	waitForOAuth: () => ipcRenderer.invoke('wait-for-oauth'),
	checkAuth: () => ipcRenderer.invoke('check-auth'),
	skipPrevious: () => ipcRenderer.invoke('skip-previous'),
	skipNext: () => ipcRenderer.invoke('skip-next'),
	togglePlayPause: () => ipcRenderer.invoke('toggle-play-pause'),
	onToggleResizeHandles: (callback) => ipcRenderer.on('toggle-resize-handles', callback)
})


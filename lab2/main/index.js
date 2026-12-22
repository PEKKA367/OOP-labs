const { ipcRenderer } = require('electron');

ipcRenderer.on('select-tool', (event, toolId) => {
    console.log('Обрано інструмент:', toolId);
});
const { ipcRenderer } = require('electron');

const resultDiv = document.getElementById('result');

ipcRenderer.on('show-result', (event, text) => {
    resultDiv.textContent = text;
});

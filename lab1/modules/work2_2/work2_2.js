const { ipcRenderer } = require('electron');

const backBtn = document.getElementById('backBtn');
const okBtn = document.getElementById('okBtn');
const cancelBtn = document.getElementById('cancelBtn');

backBtn.addEventListener('click', () => {
    ipcRenderer.send('mod2-2-back');
});

okBtn.addEventListener('click', () => {
    ipcRenderer.send('mod2-2-ok', 'ok');
});

cancelBtn.addEventListener('click', () => {
    ipcRenderer.send('mod2-2-cancel');
});
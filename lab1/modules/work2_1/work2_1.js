const { ipcRenderer } = require('electron');

const nextBtn = document.getElementById('nextBtn');
const cancelBtn = document.getElementById('cancelBtn');

nextBtn.addEventListener('click', () => {
    ipcRenderer.send('mod2-1-ok', 'next');
});

cancelBtn.addEventListener('click', () => {
    ipcRenderer.send('mod2-1-cancel');
});
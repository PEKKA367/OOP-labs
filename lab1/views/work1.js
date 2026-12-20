const { ipcRenderer } = require('electron');

const slider = document.getElementById('slider');
const valueLabel = document.getElementById('valueLabel');
const okBtn = document.getElementById('okBtn');
const cancelBtn = document.getElementById('cancelBtn');

slider.addEventListener('input', () => {
    valueLabel.textContent = slider.value;
});

okBtn.addEventListener('click', () => {
    ipcRenderer.send('mod1-ok', Number(slider.value));
});

cancelBtn.addEventListener('click', () => {
    ipcRenderer.send('mod1-cancel');
});

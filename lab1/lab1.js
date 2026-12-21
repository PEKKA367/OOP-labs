const Work1Dialog = require('./modules/work1/Work1Dialog');
const Work2FirstDialog = require('./modules/work2_1/Work2FirstDialog');
const Work2SecondDialog = require('./modules/work2_2/Work2SecondDialog');

const {app, BrowserWindow, Menu} = require('electron');
const path = require('path');

let mainWindow = null;

function createMainWindow() {
    mainWindow = new BrowserWindow({
        width: 1000,
        height: 1000,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    mainWindow.loadFile(path.join(__dirname, 'main', 'index.html'));

    const menuTemplate = [
        {
            label: 'Файл',
            submenu: [
                {label: 'Вихід', role: 'quit'}
            ]
        },
        {
            label: 'Дії',
            submenu: [
                {
                    label: 'Робота1',
                    click: async () => {
                        const dialog = new Work1Dialog(mainWindow);
                        const selectedNumber = await dialog.open();
                        if (selectedNumber !== null) {
                            mainWindow.webContents.send('show-result', 'Вибране число: ' + selectedNumber);
                        }
                    }
                },
                {
                    label: 'Робота2',
                    click: async () => {
                        let step = 1;

                        while (step !== 0) {
                            if (step === 1) {
                                const dialog1 = new Work2FirstDialog(mainWindow);
                                const result1 = await dialog1.open();
                                if (result1 === 'next') {
                                    step = 2;
                                } else {
                                    step = 0;
                                }
                            } else if (step === 2) {
                                const dialog2 = new Work2SecondDialog(mainWindow);
                                const result2 = await dialog2.open();

                                if (result2 === 'back') {
                                    step = 1;
                                } else {
                                    if (result2 === 'ok') {
                                        mainWindow.webContents.send('show-result', 'Робота 2: діалог успішно завершено');
                                    }
                                    step = 0;
                                }
                            }
                        }
                    }
                }
            ]
        }
    ];

    if (process.platform === 'darwin') {
        menuTemplate.unshift({
            label: app.name,
            submenu: [{label: 'Вихід', role: 'quit'}]
        });
    }

    const menu = Menu.buildFromTemplate(menuTemplate);
    Menu.setApplicationMenu(menu);
}

app.whenReady().then(createMainWindow);

app.on('window-all-closed', () => {
    app.quit();
});
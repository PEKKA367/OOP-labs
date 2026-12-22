const { app, BrowserWindow, Menu, dialog } = require('electron');
const path = require('path');

let mainWindow = null;

function selectTool(toolId, toolName) {
    if (!mainWindow || mainWindow.isDestroyed()) return;

    mainWindow.setTitle(`Lab 2 — ${toolName}`);
    mainWindow.webContents.send('select-tool', toolId);
}

function createMainWindow() {
    mainWindow = new BrowserWindow({
        width: 900,
        height: 650,
        title: 'Lab 2 — Графічний редактор',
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
                { label: 'Вихід', role: 'quit' }
            ]
        },
        {
            label: "Об'єкти",
            submenu: [
                { label: 'Крапка', click: () => selectTool('point', 'Крапка') },
                { label: 'Лінія', click: () => selectTool('line', 'Лінія') },
                { label: 'Прямокутник', click: () => selectTool('rect', 'Прямокутник') },
                { label: 'Еліпс', click: () => selectTool('ellipse', 'Еліпс') }
            ]
        },
        {
            label: 'Довідка',
            submenu: [
                {
                    label: 'Про програму',
                    click: () => {
                        dialog.showMessageBox(mainWindow, {
                            type: 'info',
                            title: 'Довідка',
                            message: 'Лабораторна робота №2 — Графічний редактор',
                            detail: 'Варіант 5 (Ж = 5)\nФігури: Крапка, Лінія, Прямокутник, Еліпс'
                        });
                    }
                }
            ]
        }
    ];

    if (process.platform === 'darwin') {
        menuTemplate.unshift({
            label: app.name,
            submenu: [{ label: 'Вихід', role: 'quit' }]
        });
    }

    const menu = Menu.buildFromTemplate(menuTemplate);
    Menu.setApplicationMenu(menu);
}

app.whenReady().then(createMainWindow);

app.on('window-all-closed', () => {
    app.quit();
});
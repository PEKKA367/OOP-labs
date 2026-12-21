const { BrowserWindow, ipcMain } = require('electron');

class BaseDialog {
    static #activeDialog = null;
    #window = null;
    #isDone = false;
    #parentWindow;
    #htmlPath;
    #width;
    #height;
    #okChannel;
    #cancelChannel;
    #backChannel;

    constructor(parentWindow, options) {
        if (new.target === BaseDialog) {
            throw new Error('Це абстрактний клас, який не можна створити напряму');
        }

        this.#parentWindow = parentWindow;
        this.#htmlPath = options.htmlPath;
        this.#width = options.width || 340;
        this.#height = options.height || 180;
        this.#okChannel = options.okChannel;
        this.#cancelChannel = options.cancelChannel;
        this.#backChannel = options.backChannel || null;
    }

    open() {
        return new Promise((resolve) => {
            if (BaseDialog.#activeDialog && BaseDialog.#activeDialog !== this) {
                BaseDialog.#activeDialog.#forceClose();
            }

            BaseDialog.#activeDialog = this;

            if (this.#window && !this.#window.isDestroyed()) {
                this.#window.close();
            }

            this.#isDone = false;

            this.#window = new BrowserWindow({
                width: this.#width,
                height: this.#height,
                parent: this.#parentWindow,
                modal: true,
                resizable: false,
                webPreferences: {
                    nodeIntegration: true,
                    contextIsolation: false
                }
            });

            this.#window.setMenuBarVisibility(false);
            this.#window.loadFile(this.#htmlPath);

            const onOk = (event, value) => this.#finish(value, resolve, onOk, onCancel, onBack);
            const onCancel = () => this.#finish(null, resolve, onOk, onCancel, onBack);
            const onBack = () => this.#finish('back', resolve, onOk, onCancel, onBack);

            ipcMain.on(this.#okChannel, onOk);
            ipcMain.on(this.#cancelChannel, onCancel);
            if (this.#backChannel) {
                ipcMain.on(this.#backChannel, onBack);
            }

            this.#window.on('closed', () => {
                this.#finish(null, resolve, onOk, onCancel, onBack);
            });
        });
    }

    #forceClose() {
        if (this.#window && !this.#window.isDestroyed()) {
            this.#window.close();
        }
    }

    #finish(result, resolve, onOk, onCancel, onBack) {
        if (this.#isDone) return;
        this.#isDone = true;

        ipcMain.removeListener(this.#okChannel, onOk);
        ipcMain.removeListener(this.#cancelChannel, onCancel);
        if (this.#backChannel) {
            ipcMain.removeListener(this.#backChannel, onBack);
        }

        if (this.#window && !this.#window.isDestroyed()) {
            this.#window.close();
        }
        this.#window = null;

        if (BaseDialog.#activeDialog === this) {
            BaseDialog.#activeDialog = null;
        }

        resolve(result);
    }
}

module.exports = BaseDialog;
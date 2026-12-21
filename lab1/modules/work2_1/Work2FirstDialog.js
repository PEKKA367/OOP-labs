const path = require('path');
const BaseDialog = require('../../core/BaseDialog');

class Work2FirstDialog extends BaseDialog {
    constructor(parentWindow) {
        super(parentWindow, {
            htmlPath: path.join(__dirname, 'work2_1.html'),
            width: 340,
            height: 160,
            okChannel: 'mod2-1-ok',
            cancelChannel: 'mod2-1-cancel'
        });
    }
}

module.exports = Work2FirstDialog;
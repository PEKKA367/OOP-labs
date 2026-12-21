const path = require('path');
const BaseDialog = require('../../core/BaseDialog');

class Work2SecondDialog extends BaseDialog {
    constructor(parentWindow) {
        super(parentWindow, {
            htmlPath: path.join(__dirname, 'work2_2.html'),
            width: 380,
            height: 160,
            okChannel: 'mod2-2-ok',
            cancelChannel: 'mod2-2-cancel',
            backChannel: 'mod2-2-back'
        });
    }
}

module.exports = Work2SecondDialog;
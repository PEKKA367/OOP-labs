const path = require('path');
const BaseDialog = require('../../core/BaseDialog');

class Work1Dialog extends BaseDialog {
    constructor(parentWindow) {
        super(parentWindow, {
            htmlPath: path.join(__dirname, 'work1.html'),
            width: 340,
            height: 180,
            okChannel: 'mod1-ok',
            cancelChannel: 'mod1-cancel'
        });
    }
}

module.exports = Work1Dialog;

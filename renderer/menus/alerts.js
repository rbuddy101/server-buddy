let thismenu = this;
exports.showing = false;
exports.id = "alerts";
exports.hiddenClass = "hidden-right";
exports.getElement = function () {
    return $(`#${ thismenu.id }`);
}
const {
    ipcRenderer,
    BrowserWindowProxy
} = require("electron");
let thisalerts = this;
exports.contents = `
<div id="${thisalerts.id}" class="main-task ${thisalerts.hiddenClass}">
<div>
         <h3 class="inline-item">Useful Alerts</h3>
        
    </div>
    <style>
    </style>
`;

exports.show = function (callback) {
    if (thisalerts.showing === false) {
        if (document.currentOpenWindow) {
            document.currentOpenWindow.hide();
        }
        document.currentOpenWindow = thisalerts;
        thisalerts.showing = true;
        let alertstab = thisalerts.getElement();
        setTimeout(function () {
            $(alertstab[0]).removeClass(`${ thisalerts.hiddenClass }`)
        }, 100);
    }
    if (callback) {
        return callback
    }
}

// hides the element if we are switching to another menu
exports.hide = function () {
    let alertstab = thisalerts.getElement();
    $(alertstab[0]).addClass(`${ thisalerts.hiddenClass }`);
    thisalerts.showing = false;
}
exports.addEventListeners = function () {
}
exports.instantiate = function (callback) {
    $('.main.wrapper').append(thismenu.contents);
    thisalerts.addEventListeners();
}
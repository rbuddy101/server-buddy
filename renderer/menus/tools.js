let thismenu = this;
exports.showing = false;
exports.id = "tools";
exports.hiddenClass = "hidden-right";
exports.getElement = function () {
    return $(`#${ thismenu.id }`);
}
const {
    ipcRenderer,
    BrowserWindowProxy
} = require("electron");
const { default: Swal } = require("sweetalert2");
let thistools = this;
exports.contents = `
<div id="${thistools.id}" class="main-task ${thistools.hiddenClass}">
<div>
         <h3 class="inline-item">Useful Tools</h3>
        </div>
        <div class="main-content-container">
        <div id="${thistools.id}-list">
        <div id="trial-section"  class="content-box">
        <h3 class="subsection-text">Windows Controls</h3>
        <button id="tools-sync-time" class="btn btn-danger">Sync Server Time</button>
        <button id="tools-check-trial" class="btn btn-danger">Check Windows Expiration</button>
        <button id="tools-rearm-trial" class="btn btn-danger">Re-Arm Windows Trial</button>
        <button id="tools-activate-windows" class="btn btn-danger">Activate Windows</button>
        </div>
        <div id="network-section"  class="content-box">
        <h3 class="subsection-text">Network</h3>
        <label class="tooltips" style="position:relative;" for="location-select" title="Select Test Location">Test Location</label>
                    <select style="margin-top:7px; position:relative" class="select" name="location-select" id="location-select">
                        <option value="Virginia">Virginia (Default)</option>
                        <option value="Auto">Auto Detect</option>
                        <option value="New York">New York</option>
                        <option value="Los Angeles">Los Angeles</option>
                        <option value="Dallas">Dallas</option>
                        <option value="Germany">Germany</option>
                    </select>
        <button id="speed-test" class="btn btn-danger">Test Network</button>
        <div id="network-section"  class="network-content">
        <h4 id="ping-text" class="subsection-text">Ping: </h4>
        <h4 id="download-text" class="subsection-text">Download: </h4>
        <h4 id="upload-text" class="subsection-text">Upload: </h4>
        <h4 id="isp-text" class="subsection-text">ISP: </h4>
        <h4 id="test-server-text" class="subsection-text">Test Server: </h4>
        <h4 id="test-location-text" class="subsection-text">Test Location: </h4>

        </div> 
        <h3 id="test-progress" class="subsection-text">Progress: </h3>
        </div> 
        </div>  
        </div>
    </div>
    <style>
    </style>
`;

exports.show = function (callback) {
    if (thistools.showing === false) {
        if (document.currentOpenWindow) {
            document.currentOpenWindow.hide();
        }
        document.currentOpenWindow = thistools;
        thistools.showing = true;
        let toolstab = thistools.getElement();
        setTimeout(function () {
            $(toolstab[0]).removeClass(`${ thistools.hiddenClass }`)
        }, 100);
    }
    if (callback) {
        return callback
    }
}

// hides the element if we are switching to another menu
exports.hide = function () {
    let toolstab = thistools.getElement();
    $(toolstab[0]).addClass(`${ thistools.hiddenClass }`);
    thistools.showing = false;
}
exports.addEventListeners = function () {
    // re-arm windows trial
    $('#tools-rearm-trial').click(function () {
        ipcRenderer.invoke('rearm-trial');
        Swal.fire({
            title: 'Re-Arming Windows Trial',
            text: 'Please wait for a system popup to confirm your Re-arm. Do not click this multiple times!',
            icon: 'info',
            showCancelButton: false,
            showConfirmButton: false,
            timer: 3000,
            heightAuto: false,
        })
    });
    $('#tools-sync-time').click(function () {
        ipcRenderer.invoke('time-sync');
        Swal.fire({
            title: 'Syncing Server Time',
            text: 'Please wait for multiple pop ups to close. Do not click this multiple times!',
            icon: 'info',
            showCancelButton: false,
            showConfirmButton: false,
            timer: 6000,
            heightAuto: false,
        })
    });
    $('#tools-activate-windows').click(function () {
        ipcRenderer.invoke('activate-windows');
        // Swal.fire({
        //     title: 'Activating Windows',
        //     text: 'Please wait for a system popup to confirm your activation. Do not click this multiple times!',
        //     icon: 'info',
        //     showCancelButton: false,
        //     showConfirmButton: false,
        //     timer: 3000,
        //     heightAuto: false,
        // })
    });
    $('#tools-check-trial').click(function () {
        ipcRenderer.invoke('check-expiration');
        Swal.fire({
            title: 'Checking Windows Trial Expiration',
            text: 'Please wait for a system popup to reveal your trial length. Do not click this multiple times!',
            icon: 'info',
            showCancelButton: false,
            showConfirmButton: false,
            timer: 8000,
            heightAuto: false,
        })
    });
    $('#speed-test').click(function () {
        var location = $("#location-select").find(":selected").val()
        ipcRenderer.invoke('speed-test', location);
    });
    // tools-disable-defender
    
    }

exports.instantiate = function (callback) {
    $('.main.wrapper').append(thismenu.contents);
    thistools.addEventListeners();
}
let thismenu = this;
exports.showing = false;
exports.id = "system";
exports.hiddenClass = "hidden-right";
exports.getElement = function () {
    return $(`#${ thismenu.id }`);
}
const {
    ipcRenderer,
    BrowserWindowProxy
} = require("electron");
let thissystem = this;
exports.contents = `
<div id="${thissystem.id}" class="main-task ${thissystem.hiddenClass}">
    <div>
        <h3 class="inline-item">System</h3>
    </div>
    <div class="content-box">
        <div class="inline-checkbox">
            <label for="windows-updates" class="system-switch">Automatic Windows Updates</label>
            <label
                style="position:relative;"
                class="tooltips switch system-switch"
                title="Enable Automatic Updates">
                <input id="windows-updates" type="checkbox">
                    <span class="slider round"></span>
                </label>
            </div>
            <div class="inline-checkbox">
                <label for="windows-error-reporting" class="system-switch">Windows Error Reporting</label>
                <label
                    style="position:relative;"
                    class="tooltips switch system-switch"
                    title="Enable Error Reporting">
                    <input id="windows-error-reporting" type="checkbox">
                        <span class="slider round"></span>
                    </label>
                </div>
                <div class="inline-checkbox">
                    <label for="windows-defender-firewall" class="system-switch">Windows Defender Firewall</label>
                    <label
                        style="position:relative;"
                        class="tooltips switch system-switch"
                        title="Enable Windows Firewall">
                        <input id="windows-defender-firewall" type="checkbox">
                            <span class="slider round"></span>
                        </label>
                    </div>
                    <div class="inline-checkbox">
                        <label for="windows-defender-antivirus" class="system-switch">Windows Realtime Antivirus</label>
                        <label
                            style="position:relative;"
                            class="tooltips switch system-switch"
                            title="Enable Realtime Antivirus Monitoring">
                            <input id="windows-defender-antivirus" type="checkbox">
                                <span class="slider round"></span>
                            </label>
                        </div>
                    </div>
                    <div id="cpu-section" class="content-box">
                        <h3 class="inline-item">Cpu</h3>
                        <div class="inline-item">
                            <h4 class="inline-item">Manufacturer:
                            </h4>
                            <h4 class="inline-item" id="cpu-manufacturer"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Brand:
                            </h4>
                            <h4 class="inline-item" id="cpu-brand"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Speed:
                            </h4>
                            <h4 class="inline-item" id="cpu-speed"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Speed Min:
                            </h4>
                            <h4 class="inline-item" id="cpu-speed-min"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Speed Max:
                            </h4>
                            <h4 class="inline-item" id="cpu-speed-max"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Cores:
                            </h4>
                            <h4 class="inline-item" id="cpu-cores"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Threads:
                            </h4>
                            <h4 class="inline-item" id="cpu-threads"></h4>
                        </div>
                    </div>
                    <div id="ram-section" class="content-box">
                        <h3 class="inline-item">RAM</h3>
                        <div class="inline-item">
                            <h4 class="inline-item">Total:
                            </h4>
                            <h4 class="inline-item" id="ram-total"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Type:
                            </h4>
                            <h4 class="inline-item" id="ram-type"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Speed:
                            </h4>
                            <h4 class="inline-item" id="ram-speed"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">ECC:
                            </h4>
                            <h4 class="inline-item" id="ram-ecc"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Manufacturer:
                            </h4>
                            <h4 class="inline-item" id="ram-manufacturer"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Part #:
                            </h4>
                            <h4 class="inline-item" id="ram-part-number"></h4>
                        </div>
                    </div>
                    <div id="os-section" class="content-box">
                        <h3 class="inline-item">Operating System</h3>
                        <div class="inline-item">
                            <h4 class="inline-item">Distribution:
                            </h4>
                            <h4 class="inline-item" id="os-distro"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Release:
                            </h4>
                            <h4 class="inline-item" id="os-release"></h4>
                        </div>

                        <div class="inline-item">
                            <h4 class="inline-item">Kernel:
                            </h4>
                            <h4 class="inline-item" id="os-kernel"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Architecture:
                            </h4>
                            <h4 class="inline-item" id="os-arch"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Service Pack:
                            </h4>
                            <h4 class="inline-item" id="os-servicepack"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">UEFI:
                            </h4>
                            <h4 class="inline-item" id="os-uefi"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Hypervisor:
                            </h4>
                            <h4 class="inline-item" id="os-hypervisor"></h4>
                        </div>
                    </div>
                    <div id="net-section" class="content-box">
                        <h3 class="inline-item">Network</h3>
                        <div class="inline-item">
                            <h4 class="inline-item">Interface:
                            </h4>
                            <h4 class="inline-item" id="net-interface"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Name:
                            </h4>
                            <h4 class="inline-item" id="net-name"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">MAC:
                            </h4>
                            <h4 class="inline-item" id="net-mac"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Virtual:
                            </h4>
                            <h4 class="inline-item" id="net-virtual"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Type:
                            </h4>
                            <h4 class="inline-item" id="net-type"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">Speed:
                            </h4>
                            <h4 class="inline-item" id="net-speed"></h4>
                        </div>
                        <div class="inline-item">
                            <h4 class="inline-item">DHCP:
                            </h4>
                            <h4 class="inline-item" id="net-dhcp"></h4>
                        </div>
                    </div>
                </div>
                <style></style>
`;

exports.show = function (callback) {
    if (thissystem.showing === false) {
        if (document.currentOpenWindow) {
            document.currentOpenWindow.hide();
        }
        document.currentOpenWindow = thissystem;
        thissystem.showing = true;
        let systemtab = thissystem.getElement();
        setTimeout(function () {
            $(systemtab[0]).removeClass(`${ thissystem.hiddenClass }`)
        }, 100);
    }
    if (callback) {
        return callback
    }
}

// hides the element if we are switching to another menu
exports.hide = function () {
    let systemtab = thissystem.getElement();
    $(systemtab[0]).addClass(`${ thissystem.hiddenClass }`);
    thissystem.showing = false;
}
exports.addEventListeners = function () {
    // handle windows-defender-antivirus switch
    $('#windows-defender-antivirus').on('click', function () {
        if ($(this).prop('checked')) {
            //ipc invoke to enable windows defender
            ipcRenderer.invoke('enable-windows-defender')
            // save settings to localstorage
            localStorage.setItem('windows-defender-antivirus', true)

        } else {
            //ipc invoke to disable windows defender
            ipcRenderer.invoke('disable-windows-defender')
            // save settings to localstorage
            localStorage.setItem('windows-defender-antivirus', false)
        }
    })
    // handle windows-defender-firewall switch
    $('#windows-defender-firewall').on('click', function () {
        if ($(this).prop('checked')) {
            //ipc invoke to enable windows defender
            ipcRenderer.invoke('enable-windows-firewall')
            // save settings to localstorage
            localStorage.setItem('windows-defender-firewall', true)

        } else {
            //ipc invoke to disable windows defender
            ipcRenderer.invoke('disable-windows-firewall')
            // save settings to localstorage
            localStorage.setItem('windows-defender-firewall', false)
        }
    })

    // handle windows-error-reporting switch
    $('#windows-error-reporting').on('click', function () {
        if ($(this).prop('checked')) {
            //ipc invoke to enable windows defender
            ipcRenderer.invoke('enable-windows-error-reporting')
            // save settings to localstorage
            localStorage.setItem('windows-error-reporting', true)

        } else {
            //ipc invoke to disable windows defender
            ipcRenderer.invoke('disable-windows-error-reporting')
            // save settings to localstorage
            localStorage.setItem('windows-error-reporting', false)
        }
    }
    )
    // handle windows-updates switch
    $('#windows-updates').on('click', function () {
        if ($(this).prop('checked')) {
            //ipc invoke to enable windows defender
            ipcRenderer.invoke('enable-windows-updates')
            // save settings to localstorage
            localStorage.setItem('windows-updates', true)

        } else {
            //ipc invoke to disable windows defender
            ipcRenderer.invoke('disable-windows-updates')
            // save settings to localstorage
            localStorage.setItem('windows-updates', false)
        }
    }
    )




}
exports.instantiate = function (callback) {
    $('.main.wrapper').append(thismenu.contents);
    thissystem.addEventListeners();
    ipcRenderer.invoke('get-system-info')

    if (localStorage.getItem('windows-defender-antivirus') === 'true' || localStorage.getItem('windows-defender-antivirus') === null) {
        $('#windows-defender-antivirus').prop('checked', true)
    } else {
        $('#windows-defender-antivirus').prop('checked', false)
    }
    if (localStorage.getItem('windows-defender-firewall') === 'true' || localStorage.getItem('windows-defender-firewall') === null) {
        $('#windows-defender-firewall').prop('checked', true)
    } else {
        $('#windows-defender-firewall').prop('checked', false)
    }
    if (localStorage.getItem('windows-error-reporting') === 'true' || localStorage.getItem('windows-error-reporting') === null) {
        $('#windows-error-reporting').prop('checked', true)
    }
    else {
        $('#windows-error-reporting').prop('checked', false)
    }
    if (localStorage.getItem('windows-updates') === 'true' || localStorage.getItem('windows-updates') === null) {
        $('#windows-updates').prop('checked', true)
    } else {
        $('#windows-updates').prop('checked', false)
    }

}
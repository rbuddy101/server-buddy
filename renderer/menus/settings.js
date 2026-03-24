const os = require('os');

try {
    let thismenu = this;
    exports.showing = false;
    exports.id = "settings";
    exports.hiddenClass = "hidden-right";
    exports.getElement = function () {
        return $(`#${ thismenu.id }`);
    }
    const {
        ipcRenderer,
        BrowserWindowProxy
    } = require("electron");
    const Swal = require('sweetalert2')
    let thissettings = this;
    exports.contents = `
<div id="${thissettings.id}" class="main-task ${thissettings.hiddenClass}">
<div>
         <h3 class="inline-item">Useful settings</h3>
         </div>
         <div id="comp-name-section"  class="content-box">
            <h3 class="inline-item">Computer Nickname</h3>
         <input type"text" id="computer-name" class="standard-input" value="">
         <button id="save-computer-name" class="standard-button btn btn-danger green">Save</button>
         </div>
         <div id="cpu-section"  class="content-box">
            <h3 class="inline-item">Discord Webhook</h3>
         <input type"text" id="settings-webhook" class="standard-input" value="">
         <button id="save-webhook-button" class="standard-button btn btn-danger green">Save</button>
         <button id="test-webhook-button" class="standard-button btn btn-danger orange">Test Webhook</button>
         </div>
         <div id="alert-section"  class="content-box">
            <h3 class="inline-item">Alerts</h3>


            <div class="inline-checkbox">
            <label for="rdp-connect-alerts" class="system-switch">RDP Connect Alerts</label>
            <label
                style="position:relative;"
                class="tooltips switch system-switch"
                title="Enable RDP Connect Alerts">
                <input id="rdp-connect-alerts" type="checkbox">
                    <span class="slider round"></span>
                </label>
            </div>


            <div class="inline-checkbox">
            <label for="server-down-alerts" class="system-switch">Server Down Alerts</label>
            <label
                style="position:relative;"
                class="tooltips switch system-switch"
                title="Enable Server Down Alerts">
                <input id="server-down-alerts" type="checkbox">
                    <span class="slider round"></span>
                </label>
            </div>


            <div class="inline-checkbox">
            <label for="cpu-overload-alerts" class="system-switch">CPU Overload Alerts</label>
            <label
                style="position:relative;"
                class="tooltips switch system-switch"
                title="Enable CPU Overload Alerts">
                <input id="cpu-overload-alerts" type="checkbox">
                    <span class="slider round"></span>
                </label>
            </div>

            <div class="inline-checkbox">
            <label for="ram-overload-alerts" class="system-switch">RAM Overload Alerts</label>
            <label
                style="position:relative;"
                class="tooltips switch system-switch"
                title="Enable RAM Overload Alerts">
                <input id="ram-overload-alerts" type="checkbox">
                    <span class="slider round"></span>
                </label>
            </div>


    </div>
    </div>
    <style>
    </style>
`;

    exports.show = function (callback) {
        if (thissettings.showing === false) {
            if (document.currentOpenWindow) {
                document.currentOpenWindow.hide();
            }
            document.currentOpenWindow = thissettings;
            thissettings.showing = true;
            let settingstab = thissettings.getElement();
            setTimeout(function () {
                $(settingstab[0]).removeClass(`${ thissettings.hiddenClass }`)
            }, 100);
        }
        if (callback) {
            return callback
        }
    }

    // hides the element if we are switching to another menu
    exports.hide = function () {
        let settingstab = thissettings.getElement();
        $(settingstab[0]).addClass(`${ thissettings.hiddenClass }`);
        thissettings.showing = false;
    }
    exports.addEventListeners = function () {
        // save-webhook-button
        $('#save-webhook-button').click(function () {
            let webhook = $('#settings-webhook').val();
            // save to local storage
            // validate input as a discord webhook
            // https://discord.com/api/webhooks/WEBHOOK_ID/WEBHOOK_TOKEN

            // if webhook looks like link above then save it
            if (webhook.match(/https:\/\/discord.com\/api\/webhooks\/\d+\/[a-zA-Z0-9_-]+/g)) {
                localStorage.setItem('webhook', webhook);
                Swal.fire({
                    title: 'Success!',
                    text: 'Webhook Saved',
                    icon: 'success',
                    timer: 1500,
                    showConfirmButton: false,
                    heightAuto: false,
                })
                ipcRenderer.invoke('update-webhook', webhook);
            } else {
                Swal.fire({
                    title: 'Error!',
                    text: 'Invalid Webhook format',
                    icon: 'error',
                    confirmButtonText: 'Ok',
                    showDenyButton: true,
                    heightAuto: false,
                    denyButtonText: 'Open Webhook Help',
                }).then((result) => {
                    if (result.isDenied) {
                        console.log('open help')
                        // open help in external browser
                        require('electron').shell.openExternal('https://support.discord.com/hc/en-us/articles/228383668-Intro-to-Webhooks')

                    }
                })

            }
        })
        // test webhook button
        $('#test-webhook-button').click(function () {
            let webhook = $('#settings-webhook').val();
            // send test message to webhook
            if (webhook.match(/https:\/\/discord.com\/api\/webhooks\/\d+\/[a-zA-Z0-9_-]+/g)) {
                // send test message
                var hook = JSON.stringify(webhook)
                ipcRenderer.invoke('test-webhook', hook);
            } else {
                Swal.fire({
                    title: 'Error!',
                    text: 'Invalid Webhook format',
                    icon: 'error',
                    confirmButtonText: 'Ok',
                    showDenyButton: true,
                    heightAuto: false,
                    denyButtonText: 'Open Webhook Help',
                }).then((result) => {
                    if (result.isDenied) {
                        console.log('open help')
                        // open help in external browser
                        require('electron').shell.openExternal('https://support.discord.com/hc/en-us/articles/228383668-Intro-to-Webhooks')
                    }
                })
            }
        })

        // #rdp-connect-alerts on click save to local storage
        $('#rdp-connect-alerts').click(function () {
            let rdpconnectalerts = $('#rdp-connect-alerts').is(":checked");
            // save to local storage
            localStorage.setItem('rdp-connect-alerts', rdpconnectalerts);
        })
        // #server-down-alerts on click save to local storage
        $('#server-down-alerts').click(function () {
            let serverdownalerts = $('#server-down-alerts').is(":checked");
            // save to local storage
            localStorage.setItem('server-down-alerts', serverdownalerts);
        })
        // #cpu-overload-alerts on click save to local storage
        $('#cpu-overload-alerts').click(function () {
            let cpuoverloadalerts = $('#cpu-overload-alerts').is(":checked");
            // save to local storage
            localStorage.setItem('cpu-overload-alerts', cpuoverloadalerts);
        })
        // #ram-overload-alerts on click save to local storage
        $('#ram-overload-alerts').click(function () {
            let ramoverloadalerts = $('#ram-overload-alerts').is(":checked");
            // save to local storage
            localStorage.setItem('ram-overload-alerts', ramoverloadalerts);
        })


        $('#save-computer-name').click(function () {
            let computerName = $('#computer-name').val();
            // block anything thats not a letter or number or space
            computerName = computerName.replace(/[^a-zA-Z0-9 ]/g, "");
            // if there's a space replace it with -
            computerName = computerName.replace(/ /g, "-");
            // save to local storage
            $('#computer-name').val(computerName);
            localStorage.setItem('computer-name', computerName);
            Swal.fire({
                title: 'Success!',
                text: 'Computer Name Saved',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false,
                heightAuto: false,
            })
            ipcRenderer.invoke('update-computer-name', computerName);
        })
    }
    exports.instantiate = function (callback) {
        $('.main.wrapper').append(thismenu.contents);
        thissettings.addEventListeners();
        // load webhook from local storage
        let webhook = localStorage.getItem('webhook');
        if (webhook) {
            $('#settings-webhook').val(webhook);
        }

        try {
           let computerName = localStorage.getItem('computer-name');
              if (computerName !== null) {

                $('#computer-name').val(computerName);
                } else {
                console.log("computer name not set")
                $('#computer-name').val(os.hostname()); 
                localStorage.setItem('computer-name', os.hostname());
                }
            let rdpconnectalerts = localStorage.getItem('rdp-connect-alerts');
            if (rdpconnectalerts === 'true') {
                $('#rdp-connect-alerts').prop('checked', true);
            } else if (rdpconnectalerts !== 'false') {
                console.log("Alerts not set up. enabling all alerts")
                // set both alerts to true and save to local storage
                localStorage.setItem('rdp-connect-alerts', true);
                // check both boxes
                $('#rdp-connect-alerts').prop('checked', true);
            } else {
                console.log("rdp connect alerts disabled", rdpconnectalerts)
            }
            let serverdownalerts = localStorage.getItem('server-down-alerts');
            if (serverdownalerts === 'true') {
                $('#server-down-alerts').prop('checked', true);
            } else if (serverdownalerts !== 'false') {
                console.log("Alerts not set up. enabling all alerts")
                // set both alerts to true and save to local storage
                localStorage.setItem('server-down-alerts', true);
                // check both boxes
                $('#server-down-alerts').prop('checked', true);
                serverdownalerts = 'true'
                ipcRenderer.invoke('update-alerts', serverdownalerts);
            } else {
                console.log("server down alerts disabled", serverdownalerts)
            }
            let cpuoverloadalerts = localStorage.getItem('cpu-overload-alerts');
            if (cpuoverloadalerts === 'true') {
                $('#cpu-overload-alerts').prop('checked', true);
            } else if (cpuoverloadalerts !== 'false') {
                console.log("Alerts not set up. enabling all alerts")
                // set both alerts to true and save to local storage
                localStorage.setItem('cpu-overload-alerts', true);
                // check both boxes
                $('#cpu-overload-alerts').prop('checked', true);
            } else {
                console.log("cpu overload alerts disabled", cpuoverloadalerts)
            }
            let ramoverloadalerts = localStorage.getItem('ram-overload-alerts');
            if (ramoverloadalerts === 'true') {
                $('#ram-overload-alerts').prop('checked', true);
            } else if (ramoverloadalerts !== 'false') {
                console.log("Alerts not set up. enabling all alerts")
                // set both alerts to true and save to local storage
                localStorage.setItem('ram-overload-alerts', true);
                // check both boxes
                $('#ram-overload-alerts').prop('checked', true);
            } else {
                console.log("ram overload alerts disabled", ramoverloadalerts)
            }
            
            ipcRenderer.invoke('update-alerts', serverdownalerts);
        } catch (e) {
            console.log("Alerts not set up. enabling all alerts")
            // set both alerts to true and save to local storage
            localStorage.setItem('rdp-connect-alerts', true);
            localStorage.setItem('server-down-alerts', true);
            // check both boxes
            $('#rdp-connect-alerts').prop('checked', true);
            $('#server-down-alerts').prop('checked', true);
        }
    }
} catch (e) {
    console.error(e);
}

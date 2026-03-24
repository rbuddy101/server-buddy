let thismenu = this;
exports.showing = false;
exports.id = "security";
exports.hiddenClass = "hidden-right";
exports.getElement = function () {
    return $(`#${ thismenu.id }`);
}
const {
    ipcRenderer,
    BrowserWindowProxy,
    clipboard
} = require("electron");
const Swal = require('sweetalert2')
let thissecurity = this;

exports.contents = `

<div id="${thissecurity.id}" class="main-task ${thissecurity.hiddenClass}">
<div>
         <h3 class="inline-item">Security Options</h3>
        </div>
        <div class="main-content-container">
        <div id="${thissecurity.id}">
        <div id="rdp-section" class="content-box">
        <h3 class="subsection-text">RDP Controls</h3>
        <h3 id="rdp-port" class="subsection-text">Port:</h3> 
        <input type="form" class="standard-input" id="rdp-port-input">
        <button id="rdp-change-port" class="btn btn-danger">Change RDP Port</button>
        <button id="rdp-gen-password" class="btn btn-danger orange">Generate Password</button>
        <input type="form" class="standard-input" id="rdp-password-input">
        <button id="rdp-change-password" class="btn btn-danger red">Change Password</button>
        </div> 
        <div id="firewall-section"  class="content-box"> 
        <h3 class="subsection-text">Firewall Controls</h3>
        <h3 id="firewall-text" class="subsection-text">Whitelist</h3> 
        <input type="form" class="standard-input" id="firewall-whitelist-input">
        <button id="firewall-whitelist" class="btn btn-danger green">Whitelist IP</button>
        <h3 id="firewall-text" class="subsection-text">Blacklist</h3> 
        <input type="form" class="standard-input" id="firewall-blacklist-input">
        <button id="firewall-blacklist" class="btn btn-danger red">Blacklist IP</button>

        
        </div> 
        </div>  
        </div>
    </div>
    <style>
    </style>
`;

exports.show = function (callback) {
    if (thissecurity.showing === false) {
        if (document.currentOpenWindow) {
            document.currentOpenWindow.hide();
        }
        document.currentOpenWindow = thissecurity;
        thissecurity.showing = true;
        let securitytab = thissecurity.getElement();
        setTimeout(function () {
            $(securitytab[0]).removeClass(`${ thissecurity.hiddenClass }`)
        }, 100);
    }
    if (callback) {
        return callback
    }
}

// hides the element if we are switching to another menu
exports.hide = function () {
    let securitytab = thissecurity.getElement();
    $(securitytab[0]).addClass(`${ thissecurity.hiddenClass }`);
    thissecurity.showing = false;
}

exports.addEventListeners = function () {

    $('#firewall-whitelist').click(function () {
        let whitelist = $('#firewall-whitelist-input').val();
        if (!whitelist.match(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/)) {
            Swal.fire({
                title: 'Error!',
                text: 'Invalid IP',
                icon: 'error',
                timer: 1500,
                showConfirmButton: false,
                heightAuto: false,
            })
        } else {
            ipcRenderer.invoke('firewall-whitelist', whitelist);
            // swalfire success

        }
    });
    $('#firewall-blacklist').click(function () {
        let blacklist = $('#firewall-blacklist-input').val();
        // validate ip
        if (!blacklist.match(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/)) {
            Swal.fire({
                title: 'Error!',
                text: 'Invalid IP',
                icon: 'error',
                timer: 1500,
                showConfirmButton: false,
                heightAuto: false,
            })
        } else {
            ipcRenderer.invoke('firewall-blacklist', blacklist);

        }
    });
    // $('#rdp-change-user').click(function () {
    //     console.log('change user');
    //     rdpUser = $('#rdp-user-input').val();
    //     if (rdpUser.length >= 4) {
    //         // ask for swal confirmation
    //         Swal.fire({
    //             title: 'Are you sure?',
    //             text: `Changing RDP User to ${rdpUser}`,
    //             icon: 'warning',
    //             showCancelButton: true,
    //             heightAuto: false,
    //             confirmButtonText: 'Yes, change it!'
    //         }).then((result) => {
    //             if (result.isConfirmed) {
    //                 ipcRenderer.invoke('rdp-change-user', rdpUser);
    //             }
    //         })
    //     } else {
    //         Swal.fire({
    //             title: 'Error!',
    //             text: 'Password must be 4 characters or greater',
    //             icon: 'error',
    //             timer: 1500,
    //             showConfirmButton: false,
    //             heightAuto: false,
    //         })
    //     }
    // });
    $('#rdp-change-password').click(function () {
        var rdpPass = $('#rdp-password-input').val();
        console.log(rdpPass);
        if (rdpPass.length >= 8) {
            // ask for swal confirmation
            Swal.fire({
                title: 'Are you sure?',
                text: `Changing password to ${rdpPass}`,
                icon: 'warning',
                showCancelButton: true,
                heightAuto: false,
                confirmButtonText: 'Yes, change it!'
            }).then((result) => {
                if (result.isConfirmed) {

                    ipcRenderer.invoke('rdp-change-password', rdpPass);
                }
            })


        } else {
            console.log(rdpPass.length);
            Swal.fire({
                title: 'Error!',
                text: 'Password must be 8 characters or greater',
                icon: 'error',
                timer: 1500,
                showConfirmButton: false,
                heightAuto: false,
            })
        }
    });
    $('#rdp-change-port').click(function () {
        var rdpPort = $('#rdp-port-input').val();
        // check if it's a valid network port

        if (rdpPort.length >= 4 && rdpPort.match(/^[0-9]+$/) && rdpPort <= 65535) {

            // ask for swal confirmation
            Swal.fire({
                title: 'Are you sure?',
                text: `Changing port to ${rdpPort}`,
                icon: 'warning',
                showCancelButton: true,
                heightAuto: false,
                confirmButtonText: 'Yes, change it!'
            }).then((result) => {
                if (result.isConfirmed) {

                    ipcRenderer.invoke('rdp-change-port', rdpPort);
                } else {
                    console.log(rdpPort.length);
                    Swal.fire({
                        title: 'Error!',
                        text: 'Invalid Port',
                        icon: 'error',
                        timer: 1500,
                        showConfirmButton: false,
                        heightAuto: false,
                    })
                }
            });

        }
    });
    $('#rdp-gen-password').click(function () {
        var charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        var password = "";
        for (var i = 0; i < 15; i++) {
          password += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        console.log(password);
        $("#rdp-password-input").val(password);
        Swal.fire({
            title: 'Password Generated',
            text: `Password: ${password} Copied to clipboard`,
            icon: 'success',
            showConfirmButton: true,
            confirmButtonText: 'I am saving this password',
            heightAuto: false,
        })
        clipboard.writeText(password);
    });
}
exports.instantiate = function (callback) {
    $('.main.wrapper').append(thismenu.contents);
    thissecurity.addEventListeners();
    // Get RDP user
    ipcRenderer.invoke('get-rdp-user');
    // Get RDP port
    ipcRenderer.invoke('get-rdp-port');
}

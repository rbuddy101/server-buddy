try {
    // nova's main frontend process tasked with instantiation of menu items and their respective functions
    const bytenode = require('bytenode');
    const v8 = require('v8');
    const Swal = require('sweetalert2')
    const {
        ipcRenderer,
        shell,
        webFrame,
        ipcMain
    } = require("electron");
    webFrame.setZoomFactor(1)
    webFrame.setVisualZoomLevelLimits(1, 1)

    const menu = require('./menus/menu');
    const proxytest = require('./menus/proxytest');
    const security = require('./menus/security');
    const tools = require('./menus/tools');
    const apps = require('./menus/apps');
    const settings = require('./menus/settings');
    const alerts = require('./menus/alerts');
    const system = require('./menus/system');
    const {
        timer
    } = require('../functions/functions');
    const archiveMode = !process.env.SERVER_BUDDY_API_URL && !process.env.SERVER_BUDDY_SOCKET_URL;

    function showArchiveInfo() {
        Swal.fire({
            title: 'Archived Project',
            text: 'This public repository is an archived example of an older Electron app. Legacy account, purchasing, and hosted-service links are intentionally disabled by default.',
            icon: 'info',
            heightAuto: false,
        });
    }


    function getDate() {
        let date_ob = new Date();
        let date = ("0" + date_ob.getDate()).slice(-2);
        let month = ("0" + (date_ob.getMonth() + 1)).slice(-2);
        let hours = date_ob.getHours();
        if (hours < 10) {
            hours = '0' + hours;
        }
        let minutes = date_ob.getMinutes();
        let seconds = date_ob.getSeconds();
        return month + "/" + date + " " + hours + ":" + minutes + ":" + seconds;
    }


    // makes external links open in users default browser
    $(document).on('click', 'a[href^="http"]', function (event) {
        event.preventDefault();
        shell.openExternal(this.href);
    });

    $("#get-cloud").on('click', function (event) {
        event.preventDefault();
        showArchiveInfo();
    })

    $("#buy-server1").on('click', function (event) {
        event.preventDefault();
        showArchiveInfo();
    })

    $("#buy-server2").on('click', function (event) {
        event.preventDefault();
        showArchiveInfo();
    })

    $("#buy-server3").on('click', function (event) {
        event.preventDefault();
        showArchiveInfo();
    })

    $("#buy-server4").on('click', function (event) {
        event.preventDefault();
        showArchiveInfo();
    })

    $("#request-item").on('click', function (event) {
        console.log("Showing Request item info")
        $("#request-item").hide()
        $("#buy-server").hide()

        $("#get-cloud").hide()
        $("#request-sku").show()
        $("#max-price").show()


        $("#request-sku-module").show()
        $("#send-request-item").show()
        $("#cancel-request-item").show()
    })

    $("#add-private-item").on('click', function (event) {
        console.log("Showing Request item info")
        $("#request-item").hide()
        $("#add-item").hide()
        $("#buy-server").hide()
        $("#request-name").hide()
        $("#get-cloud").hide()
        $("#request-sku").show()
        $("#max-price").show()

        $("#request-sku-module").show()
        $("#send-request-item").show()
        $("#cancel-request-item").show()
    })

    $("#add-item").on('click', function (event) {
        console.log("Showing Request item info")
        $("#request-item").hide()
        $("#add-item").hide()
        $("#buy-server").hide()

        $("#get-cloud").hide()
        $("#request-sku").show()
        $("#max-price").show()

        $("#request-name").show()
        $("#request-sku-module").show()
        $("#send-add-item").show()
        $("#cancel-request-item").show()
    })

    $("#buy-server").on('click', function (event) {
        console.log("Showing Request item info")
        $("#request-item").hide()
        $("#add-item").hide()
        $("#get-cloud").hide()
        $("#buy-server").hide()
        $(".arson-logo").show()
        $("#buy-server1").show()
        $("#buy-server2").show()
        $("#buy-server3").show()
        $("#buy-server4").show()
        $("#buy-exit").show()
    })

    $("#buy-exit").on('click', function (event) {
        console.log("Showing Request item info")
        $("#request-item").show()
        $("#add-item").show()
        $("#get-cloud").show()
        $("#buy-server").show()
        $(".arson-logo").hide()

        $("#buy-server1").hide()
        $("#buy-server2").hide()
        $("#buy-server3").hide()
        $("#buy-server4").hide()
        $("#buy-exit").hide()
    })

    $("#cancel-request-item").on('click', function (event) {
        $("#send-add-item").hide()
        $("#add-item").show()
        $("#request-item").show()
        $("#buy-server").show()

        $("#get-cloud").show()
        $("#request-sku").val("")
        $("#max-price").val("")

        $("#request-sku").hide()
        $("#max-price").hide()

        $("#request-name").hide()
        $("#request-sku-module").hide()
        $("#send-request-item").hide()
        $("#cancel-request-item").hide()

    })
    $("#send-request-item").on('click', function (event) {
        var site = $("#request-sku-module").val()
        var sku = $("#request-sku").val()
        if (sku.length > 8 && /^[A-Za-z0-9]*$/.test(sku)) {
            $("#request-sku").val("")
            $("#max-price").val("")

            $("#request-item").show()
            $("#add-item").show()
            $("#buy-server").show()

            $("#get-cloud").show()
            $("#request-sku").hide()
            $("#max-price").hide()

            $("#request-sku-module").hide()
            $("#send-request-item").hide()
            $("#cancel-request-item").hide()

            ipcRenderer.invoke('sku-request-good', sku, site);
        } else {
            ipcRenderer.invoke('sku-request-bad');
        }

    })

    $("#send-add-item").on('click', function (event) {
        var site = $("#request-sku-module").val()
        var sku = $("#request-sku").val()
        var name = $("#request-name").val()
        var maxPrice = $("#max-price").val()
        if (maxPrice == "") {
            maxPrice = "0"
        }
        if (sku.length > 8 && /^[A-Za-z0-9]*$/.test(sku)) {

            $("#request-sku").val("")
            $("#max-price").val("")
            $("#request-name").val("")
            $("#add-item").show()
            $("#request-item").show()
            $("#buy-server").show()

            $("#get-cloud").show()
            $("#request-sku").hide()
            $("#max-price").hide()
            $("#request-name").hide()
            $("#request-sku-module").hide()
            $("#send-add-item").hide()
            $("#cancel-request-item").hide()
            ipcRenderer.invoke('sku-request-good', sku, site, true, name, maxPrice);
        } else {
            ipcRenderer.invoke('sku-request-bad', true);
        }

    })


    $(document).ready(function () {
        $('#close').click(function (e) {
            e.preventDefault();
            ipcRenderer.invoke('close-application');
        });
        $('#maximize').click(function (e) {
            e.preventDefault();
            ipcRenderer.invoke('maximize-application');
        });
        $('#minimize').click(function (e) {
            e.preventDefault();
            ipcRenderer.invoke('minimize-application');
        });
        $('.main.wrapper .halfer').css("opacity", "1");





        // login form controls

        $(document).click(function (event) {
            var text = $(event.target).text();
        });
        // window controls
        $('#register-button').click(function (e) {
            showArchiveInfo();
        })
        //help page
        $(document).keydown(function (e) {
            if (e.keyCode == 112) { // F1
                showArchiveInfo();
            }
        })

        // handle logins

        $('.main.wrapper').empty();
        $('#background-video').remove();
        $('#loading').remove();
        $('#loading-disabler').remove();
        $('.main.wrapper').addClass('access-granted')
        $('#mute-button').addClass('selected-item');
        menu.instantiate(menu.show);
        proxytest.instantiate();
        security.instantiate(security.show);
        tools.instantiate();
        apps.instantiate();
        alerts.instantiate();
        system.instantiate();
        settings.instantiate();
        proxytest.hide();
        tools.hide();
        settings.hide();
        alerts.hide();
        system.hide();
        apps.hide();
        security.show()
        $("#buy-server").show()
        $("#get-cloud").show();
        $("#request-item").show();
        $("#console-button").show();
        document.subLevel = 0;

        function showError(message) {
            ipcRenderer.invoke('error-login', message);
        }
        $('#modal-close').click(function () {
            document.closeModal()
        })

        document.closeModal = function () {
            $('#modal-message-window').animate({
                opacity: "hide"
            }, 500)
            setTimeout(function () {
                $('#modal-title').text('');
                $('#modal-message').text('');
                $('#modal-body').empty()
            }, 600)
        }

        document.showModalWindow = function (title, message, content, onclick, success, error) {
            $('#modal-title').text(title);
            $('#modal-message').text(message);
            $('#modal-body').append(content);
            $('#modal-message-window .btn').click(onclick);
            $('#modal-message-window').css('display', 'grid')
            $('#modal-message-window').css('opacity', '1')
            $('#modal-window-contents').animate({
                opacity: "show"
            }, 500)
        }
        document.watchApp = function (name) {
            ipcRenderer.invoke('watch-app', name);
            // add to watched apps
            // get watched apps array from local storage
            watchedApps = JSON.parse(localStorage.getItem('watchedApps'));
            // if watched apps is null set it to an empty array
            if (watchedApps === null) {
                watchedApps = [];
            }
            // add the app to the watched apps array
            if (watchedApps.indexOf(name) === -1) {
                watchedApps.push(name);
                // set the watched apps array to local storage
                localStorage.setItem('watchedApps', JSON.stringify(watchedApps));
                // add the app to the watched apps list
                $(`#watched-app-list`).append(`<div class="watched-app-item app-list-item" id="${name}"><div class="process-name-icon"><div class="process-icon" style="background: url(../Assets/img/${name}Logo.png); width: 30px; background-size: cover; height: 30px;"></div><div class="process-name">${name}</div></div><div class="process-status">Running</div></div>`);
                // set process status text to #4cbfa6
                $(`#${name} .process-status`).css('color', '#37BC9B');
                return true
            } else {
                return false
            }
        }
        document.stopWatchingApp = function (name) {
              // remove from watched apps
                // get watched apps array from local storage
                watchedApps = JSON.parse(localStorage.getItem('watchedApps'));
                // if watched apps is null set it to an empty array
                if (watchedApps === null) {
                    watchedApps = [];
                }
                // remove the app from the watched apps array
                if (watchedApps.indexOf(name) > -1) {
                    watchedApps.splice(watchedApps.indexOf(name), 1);
                    // set the watched apps array to local storage
                    localStorage.setItem('watchedApps', JSON.stringify(watchedApps));
                    // remove the app from the watched apps list
                    $(`#${name}`).remove();
                    // send ipc to stop watching the app
                    ipcRenderer.invoke('stop-watch-app', name);
                }
        }

        $("#settings-button").on('click', function (event) {
            console.log("clicked settings")
            //     $('body').append(
            //         `
            //     <div id="settings-modal" class="modal-message-window">
            //     <div class="modal-window-contents" style="max-height: 800px; width: 800px; margin-top: 5vh;">
            //         <div class="modal-window-controls">
            //             <div class="modal-close"></div>
            //         </div>
            //         <div class="close-modal" style="z-index:-1;width:100%;height:100%;top:0;left:0;position:fixed;">
            //         </div>
            //         <div class="modal-inner-contents">
            //             <div class="modal-title">Settings</div>
            //             <div class="modal-message">Change your settings here.</div>
            //             <div class="settings-items">
            //             <div class="discord-settings">
            //             <h2 class="discord-settings-title">Discord Webhook</h2>
            //             <input type="text" class="settings-input" id="discord-webhook-url" placeholder="Discord Webhook URL">
            //             </div>
            //             </div>
            //         </div>
            //     </div>
            // </div>
            //     `
            //     )

        })

        $("#alerts-button").on('click', function (event) {
            console.log("clicked alerts")
        })
        $("#console-button").on('click', function (event) {
            console.log("clicked console stream")
            ipcRenderer.invoke('stream-logs')
        })
        document.showWelcome = function () {
            Swal.fire({
                title: `Server Buddy v.${document.app_version}`,
                text: archiveMode
                    ? 'This build is running in archive mode. Legacy hosted services and commercial links are disabled unless you provide the optional environment variables documented in .env.example.'
                    : 'Legacy hosted integrations are enabled for this build.',
                icon: 'info',
                timer: 12000,
                showConfirmButton: true,
                confirmButtonText: 'Close',
                heightAuto: false,
            })
        }
        document.showError = function (message, confirm) {
            if (confirm) {
                Swal.fire({
                    title: 'Error',
                    text: message,
                    icon: 'error',
                    heightAuto: false,
                })
            } else {
                Swal.fire({
                    title: 'Error',
                    text: message,
                    icon: 'error',
                    timer: 3500,
                    heightAuto: false,
                })
            }
        }
        document.showSuccess = function (message, confirm) {
            if (confirm) {
                Swal.fire({
                    title: 'Success',
                    text: message,
                    icon: 'success',
                    heightAuto: false,
                })
            } else {
                Swal.fire({
                    title: 'Success',
                    text: message,
                    icon: 'success',
                    timer: 3500,
                    heightAuto: false,
                })
            }
        }
        document.showQuestion = function (title, message, questionYes, questionNo) {

            return Swal.fire({
                title: title,
                text: message,
                icon: 'question',
                heightAuto: false,
                confirmButtonText: questionYes,
                denyButtonText: questionNo,
                showDenyButton: true,
                showConfirmButton: true,
            }).then((result) => {
                if (result.isConfirmed) {
                    return true
                } else if (result.isDenied) {
                    return false
                }
            })
        }
        document.authLogin = async function () {
            await Swal.fire({
                title: 'Please Login',
                html: '<input id="swal-input1" class="swal2-input" placeholder="Email">' +
                    '<input id="swal-input2" class="swal2-input" type="password" placeholder="Password">',
                confirmButtonText: 'Login',
                showDenyButton: archiveMode,
                denyButtonText: 'Archive Info',
                heightAuto: false,
            }).then((result) => {
                if (result.isDenied) {
                    showArchiveInfo();
                } else if (result.isConfirmed) {

                    ipcRenderer.invoke('auth-login', document.getElementById('swal-input1').value, document.getElementById('swal-input2').value);

                }
            })
        }
        document.setSubLevel = function (level) {
            try {
                console.log("setting sub level", level)
                // parseInt(level);
                if (level === 0) {
                    document.subLevel = 0;
                    $("#subLevel").text("Free User");
                } else if (level == 1) {
                    document.subLevel = 1;
                    $("#subLevel").text("Beginner");
                } else if (level == 2) {
                    document.subLevel = 2;
                    $("#subLevel").text("Advanced");
                } else if (level == 3) {
                    document.subLevel = 3;
                    $("#subLevel").text("Expert");
                } else {
                    document.subLevel = 0;
                    $("#subLevel").text("Free User");
                }
            } catch (err) {
                console.log(err)
            }
        }

    })

} catch (err) {
    console.log(err)
}

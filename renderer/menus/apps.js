let thismenu = this;
let watchedApps = [];
exports.showing = false;
exports.id = "apps";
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
let thisapps = this;
exports.contents = `

<div id="${thisapps.id}" class="main-task ${thisapps.hiddenClass}">
<div>
         <h3 class="inline-item">App Manager</h3>
        </div>
        <div class="main-content-container">
        <div id="${thisapps.id}">
        <div id="app-section" class="content-box">
        <div id="app-refresh-button"></div>
        <h3 class="subsection-text">App List</h3>
        <div class="app-header-split">
        <p class="watched-freq">Found </p>
        <p class="watched-freq" id="total-apps"></p>
        <p class="watched-freq"> Apps to Manage</p>
        </div> 
    <input type="search" class="standard-input" placeholder="Search Apps" id="app-search-input">
    <div class="app-heading-split">
    <div class="app-heading">Name</div>
    <div class="app-heading">Processes</div>
    </div>
    <list id="app-list" class="list-group">
    </list>
        </div> 
        <div id="app-section" class="content-box">
        <div id="app-settings-button"></div>
        <h3 class="subsection-text">Watched Apps</h3>
        <div class="app-header-split">
        <p class="watched-freq">Checking every </p>
        <p class="watched-freq" id="watch-frequency"></p>
        <p class="watched-freq"> Seconds</p>
        </div> 
        <div class="app-heading-split">
        <div class="app-heading">Name</div>
        <div class="app-heading">Status</div>
        </div>
        <list id="watched-app-list" class="list-group">
        </list>
        </div> 

        </div>  
        </div>
    </div>
    <style>
    </style>
`;

exports.show = function (callback) {
    if (thisapps.showing === false) {
        if (document.currentOpenWindow) {
            document.currentOpenWindow.hide();
        }
        document.currentOpenWindow = thisapps;
        thisapps.showing = true;
        let appstab = thisapps.getElement();
        setTimeout(function () {
            $(appstab[0]).removeClass(`${ thisapps.hiddenClass }`)
        }, 100);
    }
    if (callback) {
        return callback
    }
}

// hides the element if we are switching to another menu
exports.hide = function () {
    let appstab = thisapps.getElement();
    $(appstab[0]).addClass(`${ thisapps.hiddenClass }`);
    thisapps.showing = false;
}


exports.addEventListeners = function () {
    $(`#app-refresh-button`).on('click', function () {
        // empty the list
        //    $(`#app-list`).empty();
        // show swal success loading
        ipcRenderer.invoke('search-apps');
        // rotate div 360 degrees slowly using jquery
        $(this).addClass('rotate');
        setTimeout(function () {
            $(`#app-refresh-button`).removeClass('rotate');
        }, 1000);

    });
    // on app search keyup filter the list
    $(`#app-search-input`).on('keyup', function () {
        let input = $(this).val();
        let list = $(`#app-list`).children();
        for (let i = 0; i < list.length; i++) {
            let item = list[i];
            let text = $(item).text();
            if (text.indexOf(input) > -1) {
                $(item).removeClass('hidden');
            } else {
                $(item).addClass('hidden');
            }
        }
    });
    $(`#watched-app-list`).on('click', '.watched-app-item', function () {
        // get id
        let name = $(this).attr('id');
        Swal.fire({
            title: 'Stop Watching App?',
            text: `Would you like to stop watching ${name}?`,
            showCancelButton: true,
            heightAuto: false,
            confirmButtonText: 'Stop Watching',
            cancelButtonText: 'Cancel',
        }).then((result) => {
            if (result.isConfirmed) {
                document.stopWatchingApp(name);
            }
        })
    });


    //app-list-item on click
    $(`#app-list`).on('click', '.app-list-app', function () {
        // get id
        let id = $(this).attr('id');
        // get  .process-name
        let name = $(`#${id} .process-name`).text();
        // let name = $(this).text();
        // get data
        let ids = $(this).data();

        Swal.fire({
            title: 'Control App',
            text: `What would you like to do with ${name}?`,
            input: 'select',
            inputOptions: {
                'Watch': 'Watch App',
                'Kill': 'Terminate App',
            },
            inputPlaceholder: 'Click To Select An Action',
            showCancelButton: true,
            heightAuto: false,

            inputValidator: (value) => {
                return new Promise((resolve) => {
                    console.log(value)
                    if (value === 'Watch') {
                        let success = document.watchApp(name);
                        if (success) {
                            resolve()
                        } else {
                            resolve('App is already being watched')
                        }
                    } else if (value === 'Kill') {
                        console.log('killing', ids)
                        ipcRenderer.invoke('kill-app', name, ids);
                        resolve()
                    } else {
                        resolve('You need to select an action')

                    }
                })
            }
        })
    });
    // app-settings-button on click
    $(`#app-settings-button`).on('click', function () {
        // Swal fire an input box asking how many seconds between refreshes
        Swal.fire({
            title: 'Set Check Rate',
            text: 'How many seconds between app checks? Must be 15 Seconds or more',
            input: 'number',
            inputAttributes: {
                autocapitalize: 'off'
            },
            showCancelButton: true,
            heightAuto: false,
            confirmButtonText: 'Set',
            cancelButtonText: 'Cancel',
            showLoaderOnConfirm: true,
            preConfirm: (value) => {
                if (value > 14 && value < 601) {
                    ipcRenderer.invoke('update-watch-interval', value);
                    localStorage.setItem('watchFrequency', value);
                    $(`#watch-frequency`).text(value);
                } else {
                    Swal.showValidationMessage(
                        `Please enter a number greater than 15 and less than 600`
                    )
                }
            },
            allowOutsideClick: () => !Swal.isLoading()
        })
    });
}

exports.instantiate = function (callback) {
    $('.main.wrapper').append(thisapps.contents);
    thisapps.addEventListeners();
    // Get wathced apps array from local storage
    watchedApps = JSON.parse(localStorage.getItem('watchedApps'));
    // if watched apps is null set it to an empty array
    if (watchedApps === null) {
        watchedApps = [];
    }
    watchFrequency = localStorage.getItem('watchFrequency');
    if (watchFrequency === null) {
        watchFrequency = 60;
    }
    $(`#watch-frequency`).text(watchFrequency);
    ipcRenderer.invoke('update-watch-interval', watchFrequency);

    // loop through watched apps and add them to the watched apps list
    for (let i = 0; i < watchedApps.length; i++) {
        let name = watchedApps[i];
        $(`#watched-app-list`).append(`<div class="watched-app-item app-list-item" id="${name}"><div class="process-name-icon"><div class="process-icon" style="background: url(../Assets/img/${name}Logo.png); width: 30px; background-size: cover; height: 30px;"></div><div class="process-name">${name}</div></div><div class="process-status">Running</div></div>`);
        // set process status text to #4cbfa6
        $(`#${name} .process-status`).css('color', '#37BC9B');
        ipcRenderer.invoke('watch-app', name);

    }
}

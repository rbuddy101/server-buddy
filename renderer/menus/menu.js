const { default: Swal } = require('sweetalert2');

try {
    exports.id = "main-menu";
    exports.hiddenClass = "hidden-left";

    let thismenu = this;

    exports.getElement = function () {
        return $(`#${ thismenu.id }`);
    }
    const {
        ipcRenderer
    } = require("electron");

    const proxytest = require('./proxytest');
    const security = require('./security');
    const tools = require('./tools');
    const settings = require('./settings');
    const apps = require('./apps');
    const alerts = require('./alerts');
    const system = require('./system');
    const donutty = require('donutty')

    const os = require('os');
    const osu = require('node-os-utils');
    const cpu = osu.cpu
    let platform = process.platform;
    exports.contents =
        `
    <div class="main-menu ${ thismenu.hiddenClass}" id="${ thismenu.id}">
        <ul id="menu-list">
           <li><div id="security-menu" class="menu-item ico task-ico selected-menu-item">Security</div></li>
           <li><div id="proxytest-menu" class="menu-item ico prof-ico inactive">Proxy Tester</div></li>
           <li><div id="tools-menu" class="menu-item ico prox-ico inactive">Tools</div></li>
           <li><div id="apps-menu" class="menu-item ico prox-ico inactive">Apps</div></li>
        </ul>
    </div>
`;

    exports.addEventListeners = function () {

        $("#security-menu").click(function () {
            $(".menu-item").removeClass("selected-menu-item")
            $("#security-menu").addClass("selected-menu-item")
            security.show();
        })
        $("#apps-menu").click(function () {
            $(".menu-item").removeClass("selected-menu-item")
            $("#apps-menu").addClass("selected-menu-item")
            apps.show();
        })
        $("#proxytest-menu").click(function () {
            $(".menu-item").removeClass("selected-menu-item")
            $("#proxytest-menu").addClass("selected-menu-item")
            proxytest.show();
        })
        $("#tools-menu").click(function () {
            $(".menu-item").removeClass("selected-menu-item")
            $("#tools-menu").addClass("selected-menu-item")
            tools.show();
        })
        $("#settings-button").on('click', function (event) {
            $(".menu-item").removeClass("selected-menu-item")
            $("#tools-menu").addClass("selected-menu-item")
            settings.show();
        })
        $("#alert-button").on('click', function (event) {
            $(".menu-item").removeClass("selected-menu-item")
            $("#tools-menu").addClass("selected-menu-item")
            alerts.show();
        })
        $("#system-button").on('click', function (event) {
            $(".menu-item").removeClass("selected-menu-item")
            $("#tools-menu").addClass("selected-menu-item")
            system.show();
        })
        $("#login-button").on('click', function (event) {
            // check css background on login button
            // if it is green, then login
            // if it is red, then logout
            if ($("#login-button").css('background').indexOf('green') !== -1) {
                // logout
                Swal.fire({
                    title: 'Are you sure?',
                    text: "You will be logged out of your account!",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: 'Yes, logout!'
                }).then((result) => {
                    if (result.isConfirmed) {
                        ipcRenderer.invoke('logout');
                    }
                })

            } else {
                document.authLogin();
            }
        })
    }

    exports.instantiate = function (callback) {
        return new Promise(function (resolve, reject) {
            $('.main.wrapper').append(thismenu.contents);
            setTimeout(function () {
                callback()
            }, 0)
            resolve(true)
        })
    }
    exports.show = async function () {
        let menu = thismenu.getElement();
        $(menu).removeClass(`${ thismenu.hiddenClass }`);
        thismenu.cpuUsage();
        //stopStars();
        thismenu.addEventListeners();
        cpu_chart = new Donutty(document.getElementById("cpu-chart"), {
            round: true,
            circle: false,
            thickness: 10,
            radius: 30,
            value: 0,
            bg: 'rgba(255, 255, 255, 0.05)',
            text: function(state) {
                return state.value;
            }
        });
        ram_chart = new Donutty(document.getElementById("ram-chart"), {
            round: true,
            circle: false,
            thickness: 10,
            radius: 30,
            value: 0,
            bg: 'rgba(255, 255, 255, 0.05)',
            text: function(state) {
                return state.value;
            }
        });
        net_chart = new Donutty(document.getElementById("net-chart"), {
            round: true,
            circle: false,
            thickness: 10,
            radius: 30,
            value: 0,
            max: 100,
            bg: 'rgba(255, 255, 255, 0.05)',
            text: function(state) {
                return state.value;
            }
        });
    }
    exports.hide = function () {
        let menu = thismenu.getElement();
        $(menu).addClass(`${ thismenu.hiddenClass }`);
    }

    function returnColor(number) {
        if (number < 10) {
            return '#4FC1E9'
        } else if (number < 20) {
            return '#4A89DC'
        }else if (number < 30) {
            return '#37BC9B'
        }else if (number < 40) {
            return '#8CC152'
        }else if (number < 50) {
            return '#D770AD'
        }else if (number < 60) {
            return '#967ADC'
        } else if (number < 70) {
            return '#F6BB42'
        } else if (number < 80) {
            return '#E9573F'
        } else {
            return '#DA4453'
        }
    }

    exports.cpuUsage = function () {
        setInterval(function () {
            try {

                cpu.usage().then(function (info) {
                    cpu_percent = info
                })
                cpu_usage = parseInt(cpu_percent)
                $('#cpu-usage').text(cpu_usage);
                cpu_chart.setState({
                    value: cpu_usage,
                    color: returnColor(cpu_usage)
                })
            } catch (error) {
                $('#cpu-usage').text(0);

            } // Try catch required since CPU usage isn't fetched until after 1 second of program initialization
            if (platform != 'darwin') {
                used_mem = ((os.totalmem - os.freemem) / 1073741824)
            } else {
                used_mem = ((os.totalmem - (os.freemem + 5200000000)) / 1073741824)
            }
            total_mem = (os.totalmem / 1073741824)


            mem_usage = (parseFloat(used_mem).toFixed(1)) + " /" + (Math.round(total_mem))
            mem_percentage = parseInt((used_mem / total_mem) * 100)
            $('#mem-percentage').text(mem_percentage)
            ram_chart.setState({
                value: mem_percentage,
                color: returnColor(mem_percentage) 
            })
            $('#sys-os').text(document.app_version);

            // report to front end
            ipcRenderer.invoke('report-cpu-mem', cpu_usage, mem_percentage);

        }, 2000);
    }
} catch (err) {
    console.log(err)
}

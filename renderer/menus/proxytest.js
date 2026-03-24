let thismenu = this;
exports.showing = false;
exports.id = "proxy";
exports.hiddenClass = "hidden-right";
exports.getElement = function() {
    return $(`#${ thismenu.id }`);
}
const timer = function (ms) {
    return new Promise(function (res) {
      setTimeout(res, ms);
    })
  }
const {
    ipcRenderer,
    BrowserWindowProxy,
    clipboard
} = require("electron");
const { default: Swal } = require("sweetalert2");
let thisproxy = this;
exports.storage = JSON.parse(localStorage.getItem('proxy-items')) || [];
exports.save = function () {
    localStorage.setItem('proxy-items', JSON.stringify(thisproxy.storage))
}
var ctrlDown = false,
    ctrlKey = 17,
    cmdKey = 91,
    vKey = 86,
    cKey = 67,
    enterKey = 13,
    proxyReg = new RegExp(/([a-zA-Z0-9-'-''.''_']+):(\d{1,6}):?([a-zA-Z0-9-'-''.''_''!''+']+)?:?([a-zA-Z0-9-'-''.''_''!''+']+)?/g);
let proxy_DOM_items;
var bb_proxys = [];

exports.contents = `
<div id="${thisproxy.id}" class="main-task ${thisproxy.hiddenClass}">
<div>
         <h3 class="inline-item">Proxy Tester</h3>
        </div>
        <div class="main-content-container">
        <div id="${thisproxy.id}-list">
        </div>  
        </div>
    </div>
    <style>
    </style>
`;
exports.instantiate = function(callback) {
    $('.main.wrapper').append(thismenu.contents);
    proxy_DOM_items = document.getElementById(`${thisproxy.id}-list`)
    thisproxy.CreateModal();
    let addGroup = thisproxy.addGroup;
    let group = {};
    group.name = $(`#${ thisproxy.id }-group-name`).val();

    group.id = 0
    group.index = 0;
    addGroup(group, true);
}
exports.show = function (callback) {
    if (thisproxy.showing === false) {
        if (document.currentOpenWindow) {
            document.currentOpenWindow.hide();
        }
        document.currentOpenWindow = thisproxy;
        thisproxy.showing = true;
        let proxytab = thisproxy.getElement();
        setTimeout(function () {
            $(proxytab[0]).removeClass(`${ thisproxy.hiddenClass }`)
        }, 100);
    }
    if (callback) {
        return callback
    }
}
exports.emptyGroup = function (groupid) {
    let index = thisproxy.storage.findIndex(function (x) {
        return x.id === groupid
    });
    console.log(index)
    $(`#proxy-group-${thisproxy.storage[index].id} > div.proxy-group-container > ul`).empty()
    thisproxy.storage[index].items = []
    document.bb_proxys[0].items = [];
    thisproxy.save();
    Swal.fire({
        title: 'Success!',
        text: 'The group has been emptied!',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        heightAuto: false,
    })
}


exports.importProxy = function () {
    // work on implementing csv proxy file imports
}

// hides the element if we are switching to another menu
exports.hide = function () {
    let proxytab = thisproxy.getElement();
    $(proxytab[0]).addClass(`${ thisproxy.hiddenClass }`);
    thisproxy.showing = false;
}
let object = {items: []}
class ProxyGroup {
    constructor(group, tasker) {
        this.index = group.index;
        this.id = group.id;
        this.name = group.name;
        this.items = group.items || [];
        this.tasker = tasker;
    }
    isEvilProxy(proxy){
        // return proxy.match(/^(10)\.(.*)\.(.*)\.(.*)/) || //10.x.x.x
        // proxy.match(/^(172)\.(1[6-9]|2[0-9]|3[0-1])\.(.*)\.(.*)/) || //172.16.x.x - 172.31.255.255
        // proxy.match(/^(192)\.(168)\.(.*)\.(.*)/) ||
        // proxy.includes('0.0.0.0') ||
        // proxy.includes('127.0.0.1') ||
        // proxy.toLowerCase().includes('localhost');
        return false
    }
    proxyCheck(){
        ipcRenderer.invoke('proxy-check');    
    }
    
    addItem(item) {
        let value = item || $(`#${ this.tasker.id }-group-${ this.id } .${ this.tasker.id }-item-input`).val();
        if (value === "") {
            //if (value === "" || !proxyReg.test(value)) {

            ipcRenderer.invoke('error-login', 'The proxy is invalid or the input field is empty...')
            return;
        }
       // console.log(`adding item ${this.tasker.id } , ${ this.id },${ this.tasker.id } `)
        let listElement = $(`#${ this.tasker.id }-group-${ this.id } ul.${ this.tasker.id }-items`);
        let index = Math.max.apply(null, Object.keys(object.items).map(function (index) {
            return parseInt(object.items[index].index)
        })) + 1;
        if (object.items.length == 0) {
            index = 0;
        }
        let proxy = value.split(':');
        let axiosObj = "";
        if(proxy.length > 2){
            axiosObj = `http://${proxy[2]}:${proxy[3]}@${proxy[0]}:${proxy[1]}`

        }else{
            axiosObj = `http://${proxy[0]}:${proxy[1]}`
        }
        let itemObject = {
            index: index,
            value: value,
            axiosObj: axiosObj,
            rateLimited: false
        }
        let this_reference = this;
     //   console.log(`adding item ${this_reference.id} , ${index},${ this_reference.tasker.id }, ${ value } `)
        listElement.append(`<li onClick="bb_proxys['${ this_reference.id }'];" data-id="${ index }" class="${ this_reference.tasker.id }-item">${ value }<a style="position:absolute;margin-left:15px"></a></li>`);

        object.items.push(itemObject);
        let thisref = this;

            document.bb_proxys[this.id].items.push(itemObject);
        
        this.tasker.save();
        $(`#${ this.tasker.id }-group-${ this.id } .${ this.tasker.id }-item-input`).val('');
    }
    copyGroup() {
        let thisProxyGroup = this;
        // loop through the items in the group and add them to the clipboard
        let clipboard = "";
        var liElement = $('.proxy-item:not(:hidden)');

        // Get the text content of the element, excluding the <a> tag then add to clipboards with a new line for each item
        var liText = liElement.contents().filter(function() {
            return this.nodeType === Node.TEXT_NODE;
          }).map(function() {
            return this.textContent.trim();
          }).get().join('\n');
        
          clipboard = liText;
        // Output the text content
        console.log(liText);
        
        // copy the text to the clipboard
        console.log(clipboard)
        navigator.clipboard.writeText(clipboard);
        Swal.fire({
            title: 'Success!',
            text: 'The group has been copied to clipboard!',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
            heightAuto: false,
        })
    }
    testGroup() {
        let thisProxyGroup = this;
        thisProxyGroup.tasker.testGroup(thisProxyGroup.id)
    }
    emptyGroup() {
        let thisProxyGroup = this;
        thisProxyGroup.tasker.emptyGroup(thisProxyGroup.id)
        object = {items: []}
    }
    deleteItem(index) {
        let thisProxyGroup = this;
        let object = this.tasker.search(this.index, this.tasker.storage);
        object.items.splice(object.items.indexOf(this.tasker.search(index, object.items)), 1)
        this.tasker.save();
        setTimeout(function () {
            $(`#${ thisProxyGroup.tasker.id }-group-${ thisProxyGroup.id } .${ thisProxyGroup.tasker.id }-item[data-id="${index}"]`).remove();
        }, 300)
    }
    filterSpeed() {
        let speedMax = $(`#filter-speed`).val();
        console.log(speedMax)
        // convert to number
        speedMax = parseInt(speedMax);
        // if speed is not a number, return
        if (isNaN(speedMax)) {
            return;
        }
        // loop through $("#proxy-group-0 > div.proxy-group-container > ul > li")
        $(`#${ this.tasker.id }-group-${ this.id } > div.${ this.tasker.id }-group-container > ul > li`).each(function (index, element) {
            let speed = $(element).find('a').text();
            // convert to number
            // remove letters
            speed = speed.replace(/[^0-9]/g, '');
            console.log(speed)
            speed = parseInt(speed);
            // if speed is not a number, return
            if (isNaN(speed)) {
                speed = 9999999
            }
            
            // if speed is less than the filter speed, hide the element
            if (speedMax < speed) {
                $(element).hide();
            } else {
                $(element).show();
            }
        });
       

    }
}

exports.addGroup = function (group, isNew = false) {
    let children = "";
    let items = group.items;
    if (isNew == false && items) {
        items.forEach(function (item) {
            let domItem = `<li data-id="${ item.index }" onClick="bb_proxys['${ group.id }'].deleteItem(${ item.index });" class="${thisproxy.id}-item">${ item.value }<a style="position:absolute;right:75px"></a></li>`;
            children += domItem;
        });
    }
    let newGroup = `
    <div id="${ thisproxy.id }-group-${group.id}">
        <h4>Select Site</h4>
        <input type="text" id="site-url" class="standard-input" placeholder="Enter Site URL">
        <div class="${ thisproxy.id }-group-container">
        <ul class="${thisproxy.id}-items">
            ${ children }
        </u>                      
    </div>
        <div class="${ thisproxy.id }-control-group">
        <input class="${thisproxy.id}-item-input" return false;" placeholder="Enter a new proxy"></input><button onclick="bb_proxys['${ group.id }'].addItem();" class="new-${ thisproxy.id }-item-submit" value="${ group.id }">+</button>
        </div>
        <div class="${ thisproxy.id }-control-group">
        <button class="${thisproxy.id}-group-test-item" onclick="bb_proxys['${ group.id }'].testGroup();">Test</button>
        <button class="${thisproxy.id}-group-copy-item" onclick="bb_proxys['${ group.id }'].copyGroup();">Copy</button>
        <button class="${thisproxy.id}-group-empty-item" onclick="bb_proxys['${ group.id }'].emptyGroup();">Empty</button>
        <button class="${thisproxy.id}-group-delete-item" onclick="bb_proxys['${ group.id }'].deleteGroup();">Delete</button>
        </div>
        <input id="filter-speed" class="${thisproxy.id}-item-input" return false;" placeholder="Filter by ms"></input><button onclick="bb_proxys['${ group.id }'].filterSpeed();" class="new-${ thisproxy.id }-filter-submit" value="${ group.id }">-</button>

    </div>
    `;
    if (isNew) {
        thisproxy.storage.push(group);
        thisproxy.save();
    }
    $(proxy_DOM_items).append(newGroup);
    bb_proxys[group.id] = new ProxyGroup(group, thisproxy);
    $(`#${ thisproxy.id }-group-${group.id} .${thisproxy.id}-item-input`).keydown(async function(e){
        if (ctrlDown && (e.keyCode == vKey)) {
            const text = clipboard.readText();
            let result;
            while (result = proxyReg.exec(text)) {
                    bb_proxys[group.id].addItem(result[0]);
            }
            await timer(500);
           $(`#${ thisproxy.id }-group-${group.id} .${thisproxy.id}-item-input`).val('');
         
        }else if(e.keyCode == enterKey){
            $(`#${ thisproxy.id }-group-${group.id} .new-${thisproxy.id}-item-submit`).click()
        }
    });
    
}
$(document).keydown(function (e) {
    if (e.keyCode == ctrlKey || e.keyCode == cmdKey) ctrlDown = true;
}).keyup(function (e) {
    if (e.keyCode == ctrlKey || e.keyCode == cmdKey) ctrlDown = false;
});
exports.search = function (nameKey, myArray) {
    for (var i = 0; i < myArray.length; i++) {
        if (myArray[i].index === nameKey) {
            return myArray[i];
        }
    }
}

exports.CreateModal = function () {
    $('body').append(`
        <div id="${ thisproxy.id }-modal" class="modal-message-window ${ thisproxy.hiddenClass }">      
            <div class="modal-window-contents" style="max-height: 330px; width: 340px;">
                <div class="modal-window-controls">      
                    <div class="modal-close"></div>
                </div>
                <div class="close-modal" style="z-index:-1;width:100%;height:100%;top:0;left:0;position:fixed;">
                </div>
                <div class="modal-inner-contents">
                    <form id="new-${ thisproxy.id }-form">
						<h3 class="modal-title">Create Proxy Group</h3>
						<p class="modal-message" style="max-width:60%; padding:15px; margin:auto;">Once you create a group, you can add multiple new proxies to each proxy group you create</p>
						<div class="modal-body" class="${ thisproxy.id }-creation-modal">
							<div class="select-group">
							<label for="${ thisproxy.id }-group-name">Group Name</label><br>
							<input id="${ thisproxy.id }-group-name" type="text" name="proxy-group-name" maxlength="20" style="width: 130px; max-width: 130px!important; text-align: center;" placeholder="Nova ISPs">
							<button id="new-${ thisproxy.id }-group-submit" onClick="" class="btn" disabled style="display:block">Create</button>
							</div>     
						</div>
                    </form>
            	</div>
        	</div>  
        </div>
    `)
}
exports.testGroup = async function (groupid) {
    try {
    var site = $("#site-url").val();
    // if does not contain http:// or https://
    if (!site.includes("www.")) {
        site = "www." + site;
    }

    if (!site.includes("http://") && !site.includes("https://")) {
        site = "https://" + site;
    }

    console.log("testing site " + site + "With length of " + document.bb_proxys[0].items.length);
        for (let i = 0; i < document.bb_proxys[0].items.length; i++) {
            console.log("testing proxy " + document.bb_proxys[0].items[i]);
            testProxy(document.bb_proxys[0].items[i], 0, site)
            await timer(40)
        }

    console.log("testing complete");
    } catch (error) {
        console.log(error);
    }

}
async function testProxy(proxy, groupid, site) {
    // SUCCESS call
    try {
        console.log("testing proxy: " + proxy)
		//.then( x => x.data)
		var proxyobj = JSON.stringify(proxy.value)
		
		ipcRenderer.invoke('test-proxy', proxyobj, site, proxy.index)
    } catch (error) {
        // $(`#proxy-group-${groupid} > div.proxy-group-container > ul > li:nth-child(${proxy.index})`).text('ERROR')
        // $(`#proxy-group-${groupid} > div.proxy-group-container > ul > li:nth-child(${proxy.index})`).css('color', '#ff1100')
       console.log(error)
    }
}

document.bb_proxys = bb_proxys;

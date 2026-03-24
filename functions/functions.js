const bytenode = require('bytenode');
const v8 = require('v8');
// const {console} = require('./console')





function randomNumber(min, max) {
	return Math.random() * (max - min) + min;
}

//timer function
const timer = function (ms) {
	return new Promise(function (res) {
		setTimeout(res, ms);
	})
}
function getFormattedTime(date) {
	var d = date || new Date();
	var z = n => ('0' + n).slice(-2);
	var zz = n => ('00' + n).slice(-3);
	return `${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}.${zz(d.getMilliseconds())}`;
}

function getSimpleFormattedTime(date) {
	var d = date || new Date();
	var z = n => ('0' + n).slice(-2);
	var zz = n => ('00' + n).slice(-3);
	return `${z(d.getHours())}:${z(d.getMinutes())}`;
}


module.exports = {

	randomNumber,
	timer,
	getFormattedTime,
	getSimpleFormattedTime,
}
'use strict';

const bytenode = require('bytenode');
const fs = require('fs');
const v8 = require('v8');

v8.setFlagsFromString('--no-lazy');

// bytenode.compileFile('./functions/functions.js', './functions/functions.jsc');
bytenode.compileFile('./main.js', './main.jsc');
fs.unlinkSync('./main.js');
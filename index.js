const fileHandler = require("./services/fileHandler");
const fileHandlerAsync = require("./services/fileHandlerAsync");
const fileHandlerAwait = require("./services/fileHandlerAwait");
const { emit } = require("./services/emitter");
const timer = require("./services/timer");
const buffer = require("./services/buffer");
const readStream = require("./services/streams/fsReadStream.js");
const pipeStream = require("./services/streams/pipe.js");
const delayedFunc = require("./utils/delay.js");
const promisify = require("./utils/promisify.js");
const reduce = require("./utils/reduce.js");

reduce();

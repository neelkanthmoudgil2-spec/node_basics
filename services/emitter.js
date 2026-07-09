const events = require("events");
const eventObj = new events();

function emit() {
  eventObj.on("greet", (name) => {
    console.log(`Hello ${name} !`);
  });

  eventObj.emit("greet", "Ram");
}

module.exports = { emit: emit };

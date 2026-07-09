const EventEmitter = require("events");
const emitter = new EventEmitter();

function timer(timeSec) {
  let ct = 0;
  emitter.on("tick", (timeLeft) => {
    console.log(`Time left - ${timeLeft}`);
  });

  emitter.on("finish", () => {
    console.log(`Countdown finish`);
  });

  const interval = setInterval(() => {
    ct++;
    if (ct === timeSec) {
      clearInterval(interval);
      emitter.emit("finish");
    }
    emitter.emit("tick", timeSec - ct);
  }, 1000);
}

module.exports = timer;

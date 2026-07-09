function delay(time) {
  return new Promise((reolve, reject) => {
    setTimeout(() => {
      reolve();
    }, time);
  });
}

async function delayedFunc(time) {
  console.log("start");
  await delay(time);
  console.log("end");
}

module.exports = delayedFunc;

function promisify() {
  fetch("https://jsonplaceholder.typicode.com/todos/1", (err, data) => {
    if (err) {
    }
    console.log(JSON.stringify(data));
  });
}

module.exports = promisify;

const fs = require("fs").promises;

function fileHandlerAsync() {
  fs.readFile("docs/100-stdout.txt", "utf-8")
    .then((data) => {
      return fs.writeFile("docs/100-stdout_copy.txt", data.toUpperCase());
    })
    .then((data) => {
      console.log("File written");
    })
    .catch((err) => {
      console.log("Error = ", err);
    });
}

module.exports = fileHandlerAsync;

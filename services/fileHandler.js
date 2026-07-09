const fs = require("fs");

function fileHandler() {
  fs.readFile("docs/100-stdout.txt", "utf-8", (err, data) => {
    if (err) {
      console.log("Error while reading file ", err.message);
    }

    console.log(`File data = ${data}`);

    fs.writeFile("docs/100-stdout_copy.txt", data, (err) => {
      if (err) {
        console.log("Error while writing file ", err.message);
      }
      console.log(`File write operation succesfull`);
    });
  });
}

module.exports = fileHandler;

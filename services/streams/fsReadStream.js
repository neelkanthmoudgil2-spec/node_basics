const fs = require("fs");

function readStream() {
  const stream = fs.createReadStream("docs/100-stdout.txt", {
    encoding: "utf-8",
    highWaterMark: 16,
  });

  const writeStream = fs.createWriteStream("docs/100-stdout-copy.txt");

  stream.on("data", (chunk) => {
    console.log(chunk);
    writeStream.write(chunk);
  });

  stream.on("error", (error) => {
    console.log(error);
  });

  stream.on("end", () => {
    writeStream.end();
  });
}

module.exports = readStream;

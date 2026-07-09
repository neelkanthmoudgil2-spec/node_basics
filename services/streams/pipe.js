const fs = require("fs");

function pipeStream() {
  const stream = fs.createReadStream("docs/100-stdout.txt", {
    encoding: "utf-8",
    highWaterMark: 16,
  });

  stream.pipe(fs.createWriteStream("docs/100-stdout-copy.txt"));
}

module.exports = pipeStream;

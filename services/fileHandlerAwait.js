const fs = require("fs").promises;

async function fileHandlerAwait() {
  try {
    const data = await fs.readFile("docs/100-stdout.txt", "utf-8");
    await fs.writeFile("docs/100-stdout_copy.txt", data.toUpperCase());
  } catch (error) {
    console.log(error);
  }
}

module.exports = fileHandlerAwait;

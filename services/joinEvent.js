const EventEmitter = require("events");
const chat = new EventEmitter();

chat.once("join", () => {
  console.log("Welcome to the chat! You are the first one here.");
});

chat.on("join", (user) => {
  console.log(`${user} joined the chat.`);
});

chat.emit("join", "Alice");
chat.emit("join", "Bob");

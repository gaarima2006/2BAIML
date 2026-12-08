const EventEmitter = require("events");
const ud = new EventEmitter();

ud.on("greet", (name) => {
  console.log(`Hello there ${name}`);
});

ud.on("exit", (code) => {
  console.log(`Exiting with code ${code}`);
});

ud.emit("greet", "Garima");
ud.emit("exit", 0);
ud.emit("greet", "kanak");
ud.emit("greet", "jhanvi");
ud.emit("greet", "kanak");
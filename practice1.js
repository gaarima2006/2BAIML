

 const B = require("events");
const obj = new B;
obj.on("student", (name, roll) => {
    console.log(`Welcome to class ${name}`);
    console.log(`Welcome to roll number ${roll}`);
});
obj.emit("student", "Garima", 73);
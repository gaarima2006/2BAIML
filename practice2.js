console.log("Start");

setTimeout(() => {
    console.log("setTimeout");
}, 1000);

setImmediate(() => {
    console.log("Immediate");
});

process.nextTick(() => {
    console.log("nextTick");
});
console.log("exit");
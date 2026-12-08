
 // const B = require("events");
// // const obj = new B;
// // obj.on("student", (name, roll) => {
// //     console.log(`Welcome to class ${name}`);
// //     console.log(`Welcome to roll number ${roll}`);
// // });
// // obj.emit("student", "Garima", 73);

// ////////////////////////2

// console.log("Start");

// setTimeout(() => {
//     console.log("setTimeout");
// }, 1000);

// setImmediate(() => {
//     console.log("Immediate");
// });

// process.nextTick(() => {
//     console.log("nextTick");
// });
// console.log("exit");
// const fs=require('fs')
// fs.writeFile("std.txt","NAME: Garima",(err)=>{
//     if(err){
//         console.log(err)
//     }
//     else{
//         console.log("file created")
//     }
// })
//  fs.readFile('std.txt','utf8',(err,data)=>{
//     if(err){
//         console.log(err)
//     }
//     else{
//         console.log(data)
//     }
//  })
//  fs.appendFile("std.txt","\nAge:28",(err,data)=>{
//     if(err)
//     {
//         console.log(err)
//     }
//     else{
//         console.log("File updated")
//     }
// } )
//       fs.unlink("std.txt", (err) => {
//       if (err) {
//         console.log(err);
//     }
//      else {
//      console.log("File deleted");
//       }
//   })

// const http = require('http');

// // Create HTTP server
// const server = http.createServer((req, res) => {

//     // Route 1: Home
//     if (req.url === '/') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' });
//         res.end('Welcome to/ College');
//     }

//     // Route 2: About
//     else if (req.url === '/about') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' });
//         res.end('About College');
//     }

//     // Route 3: Contact
//     else if (req.url === '/contact') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' });
//         res.end('Contact Information');
//     }

//     // Route 4: Students
//     else if (req.url === '/students') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' });
//         res.end('Student Details');
//     }

//     // Invalid route
//     else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' });
//         res.end('404 Page Not Found');
//     }
// });

///////////////1
const b= require("events")
const obj= new b();
let p=0;
let a=0;
obj.on("studentPresent",(name,roll,sub)=>{
    p++;
    console.log(`hello my name is ${name}`);
    console.log(` my roll no. is ${roll}`);
    console.log(` my sub is ${sub}`);
});
obj.emit("studentPresent","Garima",73,"WebD")
obj.emit("studentPresent","Kanak",73,"WebD")
obj.on("studentAbsent",(name,roll)=>{
    a++;
    console.log(`The student is absent ${name}`)
     console.log(`The student is absent rollno. ${roll}`)
})
obj.emit("studentAbsent","Jhanvi",84)
obj.on("attendenceSummary",()=>{
    console.log("Total present students:",p);
    console.log("Total absent students:",a);
})
obj.emit("attendenceSummary")
///////////////////////////////////////2


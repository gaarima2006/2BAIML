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
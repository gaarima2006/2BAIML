const fs=require('fs')
fs.writeFile("std.txt","NAME: Garima",(err)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log("file created")
    }
})
 fs.readFile('std.txt','utf8',(err,data)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log(data)
    }
 })
 fs.appendFile("std.txt","\nAge:28",(err,data)=>{
    if(err)
    {
        console.log(err)
    }
    else{
        console.log("File updated")
    }
} )
      fs.unlink("std.txt", (err) => {
      if (err) {
        console.log(err);
    }
     else {
     console.log("File deleted");
      }
  })

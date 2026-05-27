const fs=require("fs");
fs.writeFile("file2.txt","I am learning fs module",(err)=>{
    if(err){
        console.log(err);
    }
    console.log("file has been written successfully");
})
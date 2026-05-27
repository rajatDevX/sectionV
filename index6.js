const fs=require("fs");
fs.appendFile("file2.txt","I am adding new content in file2.txt",(err)=>{
    if(err){
        console.log(err);
    }
    console.log("file has been appended successfully");
})
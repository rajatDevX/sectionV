const express=require("express");
const path=require("path");
const app=express();
app.set("view engine","ejs");
// app.get("/",(req,res)=>{
//    res.sendFile(path.join(__dirname,"index1.html"))
   
// //    /Users/rajat/Downloads/sectionV
// });
app.get("/",(req,res)=>{
    res.render("index",{
        name:"kriti",
        Branch:"cse",
        city:"Mathura",
        skills:["html","css","javaScript","express"],
        teammates:["deva","preksha","karthik","satyarth"]
    });
})

app.listen(3000,()=>{
    console.log(`server is running at address http://localhost:3000`);
});
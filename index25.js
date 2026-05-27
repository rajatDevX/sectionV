const express=require("express");

const app=express();
// if(req.url==="/" && req.method==="GET"){
//     res.end("Hello world")
// }


app.get("/",(req,res)=>{
    res.send("Hello world");
});

app.get("/home",(req,res)=>{
    res.send("this is my home page");
});

app.get("/about",(req,res)=>{
    res.send("this is my about page")
});

app.get("/contact",(req,res)=>{
    console.log("this is my contact page");
});
app.listen(3000,()=>{
    console.log(`server is running at address http://localhost:3000`);
});
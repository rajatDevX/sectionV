const express=require("express");

const app=express();


app.post("/login",(req,res)=>{
   console.log(req.body);
   res.send("login successful");
});

app.listen(3000,()=>{
    console.log("server is running at address http://localhost:3000");
});
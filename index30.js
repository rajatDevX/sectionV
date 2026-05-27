const express=require("express");
const app=express();

app.use(express.urlencoded({extended:true}));

app.post("/post",(req,res)=>{
    res.send("data sent successfully");
})

app.listen(3000);
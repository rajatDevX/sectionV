const express=require('express');

const app=express();


app.get("/",(req,res)=>{
    res.send("Hello world this is my first server using express");
});


app.get("/about",(req,res)=>{
    res.send("about page");
});


app.get("/user/:name",(req,res)=>{
    res.send("Hello "+req.params.name);
});

app.get("/search",(req,res)=>{
res.send(req.query);
});

app.get("/api",(req,res)=>{
    res.json({name:"rajat",tech:"mern"})

});
app.listen(3000,()=>{
    console.log("Server is running at address http://localhost:3000 ");
});
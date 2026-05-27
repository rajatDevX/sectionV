const express=require("express");

const app=express();

app.get("/search",(req,res)=>{
    res.send(`user name ${req.query.name} and has branch ${req.query.branch}`
        );
    

});
app.listen(3000,()=>{
    console.log(`server is running at  address http://localhost:3000/search?name=salil&branch=mechanical`);
})
const express=require("express");

const app=express();

app.get("/user/:id",(req,res)=>{
    res.send("user has a id "+req.params.id);
});
app.listen(3000,()=>{
    console.log(`server is running at  address http://localhost:3000/user/23`);
})
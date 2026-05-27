const express=require("express");

const app=express();
// res.setHeader("content-type":"text/json");

app.get("/users",(req,res)=>{
    res.json([
        {
            name:"krishna",
            age:21,
            course:"civil"
        },
        {
            name:"karan",
            age:22,
            course:"cse"
        }]
    )
   
});

app.listen(3000,()=>{
    console.log(`server is running at address http://localhost:3000/users`);
});
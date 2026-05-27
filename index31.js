const express=require("express");

const app=express();
// http://localhost:3000/search?name=salil&branch=mechanical
app.use(express.urlencoded({extended:true}));

app.get("/search",(req,res)=>{
    res.send(`user name ${req.query.name} and has branch ${req.query.branch}`
        );
    });
app.post("/search",(req,res)=>{
    res.send(`data posted successfully for user name ${req.query.name} and has branch ${req.query.branch}`
        );
    });
    app.post("/post",(req,res)=>{
        res.send("data sent successfully");
        console.log(req.body);
    })

    app.use((req,res)=>{
        res.status(404).send("page not found");
    });
app.listen(3000,()=>{
    console.log(`server is running at  address http://localhost:3000/search?name=salil&branch=mechanical`);
});
const express=require("express");
const app=express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.json(
        {
            name:"Neha"
        }
    );
});
app.get("/user/:id",(req,res)=>{
    const id=req.params.id;
    res.json({
       id
    }
        
    );
});
app.get("/search",(req,res)=>{
    const name=req.query.name;
    const city=req.query.city;
    res.json({
        name,
        city
    })
});
app.post("/user",(req,res)=>{
    const name=req.body.name;
    const city=req.body.city;
    res.json({
       Name:name,
       City:city
    });
});


app.listen(3000);
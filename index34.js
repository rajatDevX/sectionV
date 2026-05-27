const express=require("express");
const path=require("path");
//   /user/rajat/coding
// \user\rajat\coding
const app=express();
// app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.get("/",(req,res)=>{
   res.sendFile(path.join(__dirname,"index.html"));
});
app.post("/submit",(req,res)=>{
    console.log(req.body);
    res.send(`student has name ${req.body.name} and has branch ${req.body.branch}`);
});
app.listen(3000,()=>{
    console.log(`server is running at address http://localhost:3000`)
});
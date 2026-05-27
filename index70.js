const express=require("express");
const app=express();

// Logging middleware
app.use((req,res,next)=>{
   console.log("method:=> "+req.method);
   console.log("url:=> "+req.url);
   next();
});
function auth(req,res,next){
    const token =req.headers.authorization;
    if(token!=="secret12"){
        res.status(500).json({message:"Unauthorized access"});
    }
    else{
        next();
    }
}

app.get("/",(req,res)=>{
    res.send("hello world");
});
app.get("/dashboard",auth,(req,res)=>{
    res.send("welcome to dashboard");
})
app.get("/profile",(req,res)=>{
    throw new Error("Something went wrong");
})

app.use((err,req,res,next)=>{
    console.error(err.message);
    res.status(500).json({message:"Internal Server Error"});
});
app.listen(3000);
const express=require("express");
const app=express();
const mongoose=require("mongoose");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
app.use(express.json());
async function connectDB(){
    try{
        await mongoose.connect("mongodb://localhost:27017/myDB11");
        console.log("DB connected successfully✅ ");

    }
    catch(error){
        console.log("error:",error);
    }
}
connectDB();
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
});
const User=mongoose.model("User",userSchema);
app.post("/signup",async(req,res)=>{
    const {name,email,password}=req.body;//object destructuring
    const exist=await User.findOne({email});
    if(exist){
        return res.send("User already exist");
    }
    const hashedPassword=await bcrypt.hash(password,10);
    const user=new User({name,email,password:hashedPassword});
    await user.save();
    res.json({message:"signUp successful✅"});


})
// app.post("/login",async(req,res)=>{

// })
app.post("/login",async(req,res)=>{
    const {email,password}=req.body;
    const user=await User.findOne({email});
    if(!user){
        return res.send("user not found");
    }
    const compare=await bcrypt.compare(password,user.password);
    if(!compare){
        return res.send("please enter correct password");
    }
    const token=jwt.sign({id:user._id},"mySecretKey",{expiresIn:"1h"});
    res.json({
        message:"login successful ✅",
        token
    });


})
function authMiddleware(req,res,next){
    const token=req.headers.authorization;
    if(!token){
        return res.status(404).res.json({error:"token not found"});
    }
    const decoded=jwt.verify(token,"mySecretKey");
    req.userId=decoded.id;
    next();

}
app.get("/profile",authMiddleware,async(req,res)=>{
    const user=await User.findById(req.userId);
    res.json(user);
})
app.listen(3000);

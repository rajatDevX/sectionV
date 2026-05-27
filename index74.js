const express=require("express");
const mongoose=require("mongoose");
const app=express();
app.use(express.json());
async function connectDB(){
    try{
        await mongoose.connect("mongodb://localhost:27017/myDB7");
        console.log("DB connected successfully✅ ");

    }
    catch(error){
        console.log("error:",error);
    }
}
connectDB();
const userSchema=new mongoose.Schema({
    name:String,
    age:Number,
    city:String

});
const User=mongoose.model("User",userSchema);
app.post("/users",async(req,res)=>{
    const user=await User.create(req.body);
    res.json(user);
})
app.get("/users",async(req,res)=>{
    const users=await User.find();
    res.json(users);
}) 
app.get("/user/:id",async(req,res)=>{
    const user=await User.findById(req.params.id);
    res.json(user);

})
app.put("/user/:id",async(req,res)=>{
    const user=await User.findByIdAndUpdate(req.params.id,req.body,{new :true});
    res.json(user);
})
app.delete("/user/:id",async(req,res)=>{
    const user=await User.findByIdAndDelete(req.params.id);
    res.json({message:"user has been deleted successfully✅"});
})
app.get("/filter",async(req,res)=>{
    const users=await User.find({age:{$gt:22}});
    res.json(users);
})
app.listen(3000);


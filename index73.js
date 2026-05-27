const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/mydatabase2");
    console.log("DB Connected");
  } catch (error) {
    console.log("connection error:",error);
    process.exit(1);
  }
}
connectDB()

const userSchema=new mongoose.Schema({
    name:String,
    age:Number,
    email:String
});


const User = mongoose.model("User", userSchema);

app.post("/users",async(req,res)=>{
    const user=await User.create(req.body);
    res.json(user);

});

app.get("/users",async(req,res)=>{
    const users=await User.find();
    res.json(users);
});

app.get("/user/:id",async(req,res)=>{
    const user=await User.findById(req.params.id);
    res.json(user);
});
app.put("/update/:id",async(req,res)=>{
    const user=await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.json(user);
});
app.delete("/delete/:id",async(req,res)=>{
    await User.findByIdAndDelete(req.params.id);
    res.json({message:Deleted});
});

app.listen(3000);

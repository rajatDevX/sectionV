const express=require("express");
const mongoose=require("mongoose");
const app=express();
app.use(express.json());
async function connectDB(){
    try{
        await mongoose.connect("mongodb://localhost:27017/myDB20");
        console.log("DB connected successfully ✅");

    }
    catch(error){
        console.log("error: ",error);
        process.exit(1);
    }
    
}

connectDB();
const notesSchema=new mongoose.Schema({
    title:String,
    content:String,
    tags:[String],
    likes:{
        type:Number,
        default:0
    }
});
const Note=mongoose.model("Note",notesSchema);
app.post("/notes",async(req,res)=>{
    try{
        const note=await Note.create(req.body);
        res.send(note);

    }
    catch(error){
         res.status(500).json({error:"internal server error"});
    }
});
app.get("/notes",async(req,res)=>{
    try{
        const notes=await Note.find();
        res.send(notes);
    }
    catch(error){
        res.status(500).json({error:"internal server error"});  
    }
});
app.get("/notes/search",async(req,res)=>{
    try{
        const {q}=req.query;
        const notes=await Note.find({
            $or:[
                {title:{$regex:q,$options:"i"}},
                {content:{$regex:q,$options:"i"}},
                {tags:{$regex:q,$options:"i"}}
            ]
        })
        res.json(notes);

    }
    catch(error){
        res.status(500).json({error:"internal server error"});
    }
})


app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});


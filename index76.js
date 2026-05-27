const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");
const app = express();
app.use(express.json());
async function connectDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/myDB14");
    console.log("DB connected successfully ✅");
  } catch (error) {
    console.log("error: ", error);
    process.exit(1);
  }
}
connectDB();
const urlSchema=new mongoose.Schema({
    originalUrl:{
        type:String,
        required:true

    },
    shortId:{
        type:String,
        unique:true

    },
    clicks:{
        type:Number,
        default:0

    }
})
const Url=mongoose.model("Url",urlSchema);
app.post("/shorten",async(req,res)=>{
    const { originalUrl } = req.body;
    const shortId = shortid.generate();
    const newUrl = new Url({ originalUrl, shortId });
    await newUrl.save();
    res.json({ originalUrl, shortUrl: `http://localhost:3000/${shortId}` });
});



app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});

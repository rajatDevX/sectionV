const mongoose=require("mongoose");

async function connectDB(){
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/mydatabase");
        console.log("DB Connected");

    }
    catch(error){
        console.error("DB Connection Failed", error);
        process.exit(1);
    }

}
connectDB();
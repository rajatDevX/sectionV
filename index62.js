const express=require("express");
const app=express();
const users=require("./MOCK_DATA.json");
const fs=require("fs");

app.use(express.json());

app.get("/users",(req,res)=>{
    const html=`
    <ul>
        ${users.map(user=>`<li>${user.first_name} ${user.last_name} </li>`).join("")}
    <ul>
    `;
    res.send(html);
})

app.get("/api/users",(req,res)=>{
   res.json(users);
})
app.get("/api/users/:id",(req,res)=>{
    const id=req.params.id;
    const user=users.find(user=>user.id==id);
    if(user){
        res.json(user);
    }else{
        res.status(404).json({message:"User not found"});
    }
});
app.patch("/api/users/:id",(req,res)=>{
    const  id=req.params.id;
    const body=req.body;
    const userIndex=users.findIndex(user=>user.id==id);
    if(userIndex==-1){
        return res.status(404).json({message:"user not found"});

    }
    users[userIndex]={...users[userIndex],...body};
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err)=>{
        if(err){
            return res.status(500).json({message:"error saving data"})
        }
        return res.json({status:"users updated successfully"});
    })
    

})


app.listen(3000,()=>{
    console.log("Server is running on port 3000");  
})
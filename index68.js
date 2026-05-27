const express=require("express");
const app=express();
const fs=require("fs");

const users=require("./MOCK_DATA.json");

app.use(express.json());

app.get("/users",(req,res)=>{
    const html=`
    <ul>
        ${users.map(user=>`<li>${user.first_name} ${user.last_name} </li>`).join("")}
    </ul>
    `;
    res.send(html);


})

app.patch("/api/users/:id",(req,res)=>{
    const id=req.params.id;
    const index=users.findIndex((user)=>user.id==id);
    if(index==-1){
        return res.status(404).json({message:"User not found"});
    }
   users[index]={...users[index],...req.body};
   fs.writeFile("MOCK_DATA.json",JSON.stringify(users),(err)=>{ 
    if(err){
        return res.status(500).json({message:"Error updating user"});
    }
    return res.json(users[index]);
   });



});
app.get("/api/users/:id", (req, res) => {
  const id = req.params.id;
  const user = users.find((user) => user.id == id);
  if (!user) {
    return res.status(404).json({ message: "users not found" });
  }
  return res.json(user);
});

app.get("/api/users",(req,res)=>{
    return res.json(users);
})

app.post("/api/users",(req,res)=>{
    const newUser={
        id:users.length+1,
        ...req.body
    }
    fs.writeFile("MOCK_DATA.json",JSON.stringify(users),(err)=>{
        if(err){
            return res.status(500).json({message:"users can not be updated"})
        }
        else{
            return res.json({message:"users updated successfully"})
        }

    })
})
app.delete("/api/users/:id",(req,res)=>{
    const id=req.params.id;
    const userIndex=users.findIndex(user=>user.id==id);
    if(userIndex==-1){
        return res.status(404).json({message:"users not found"});
    }
    users.splice(userIndex,1);
    fs.writeFile("MOCK_DATA.json",JSON.stringify(users),(err)=>{
        if(err){
            res.status(404).json({message:"users can not be deleted"});
        }
        else{
            res.json({message:"user has been deleted successfully"});
        }
    })

});




app.listen(3000);

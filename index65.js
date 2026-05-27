const express = require("express");

const app = express();

const users = [
  { name: "shyam", city: "Mathura" },
  {
    name: "vinayak",
    city: "Noida",
  },
  {
    name: "Keshave",
    city: "Etawah",
  },
];

app.get("/",(req,res)=>{
    res.json(users);
})

app.listen(3000);

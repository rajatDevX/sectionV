const express = require("express");
const connectDB = require("./config/db");
const Student = require("./models/Student");

const app = express();
app.use(express.json());

// connect DB
connectDB();

// routes
app.get("/students", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

app.post("/students", async (req, res) => {
  const newStudent = await Student.create(req.body);
  res.json(newStudent);
});

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});

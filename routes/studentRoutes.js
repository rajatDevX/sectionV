const express = require("express");
const router = express.Router();
let students = [];
router.get("/", (req, res) => {
  res.status(200).json(students);
});
router.post("/", (req, res) => {
  const student = { id: Date.now(), name: req.body.name };
  students.push(student);
  res.status(201).json(student);
});
router.put("/:id", (req, res) => {
  const student = students.find((s) => s.id == req.params.id);
  if (!student) {
    return res.status(404).json({ error: "Not found" });
  }
  student.name = req.body.name;
  res.json(student);
});
module.exports = router;

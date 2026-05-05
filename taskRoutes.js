const express = require("express");
const router = express.Router();
const Task = require("../models/Task");


// 📌 GET all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    console.log("GET ERROR:", err.message);
    res.status(500).json({ message: err.message });
  }
});


// 📌 CREATE task
router.post("/", async (req, res) => {
  try {
    console.log("Incoming data:", req.body); // ✅ Debug

    const { title, description, status, userId } = req.body;

    // ✅ Basic validation
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    // ✅ Default userId (prevents crash)
    const newTask = new Task({
      title,
      description: description || "",
      status: status || "todo",
      userId: userId || "demo-user"
    });

    const saved = await newTask.save();
    res.json(saved);

  } catch (err) {
    console.log("POST ERROR:", err.message); // ✅ Debug
    res.status(500).json({ message: err.message });
  }
});


// ✏️ UPDATE task
router.put("/:id", async (req, res) => {
  try {
    console.log("Update data:", req.body);

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTask);

  } catch (err) {
    console.log("UPDATE ERROR:", err.message);
    res.status(500).json({ message: err.message });
  }
});


// 🗑️ DELETE task
router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });

  } catch (err) {
    console.log("DELETE ERROR:", err.message);
    res.status(500).json({ message: err.message });
  }
});


// ✅ Export
module.exports = router;
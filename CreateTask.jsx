import React, { useState } from "react";
import axios from "axios";

function CreateTask({ onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return alert("Task title required");

    try {
      const res = await axios.post("http://localhost:5000/api/tasks", {
        title,
        status,
      });

      // ✅ Send new task to parent (Dashboard)
      onTaskCreated(res.data);

      // ✅ Reset form
      setTitle("");
      setStatus("todo");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: "8px", marginRight: "10px", width: "200px" }}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      >
        <option value="todo">Todo</option>
        <option value="inprogress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <button type="submit" style={{ padding: "8px 15px" }}>
        Add Task
      </button>
    </form>
  );
}

export default CreateTask;
import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // 📌 Load tasks
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  // 📌 Create Task
  const handleCreate = async (e) => {
    e.preventDefault();

    if (!title) return;

    const res = await createTask({
      title,
      description,
      status: "todo",
    });

    setTasks([...tasks, res.data]);
    setTitle("");
    setDescription("");
  };

  // 🗑️ Delete Task
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  // ✏️ Edit Task
  const handleEdit = async (task) => {
    const newTitle = prompt("Edit title", task.title);
    const newDesc = prompt("Edit description", task.description);

    if (!newTitle) return;

    try {
      const res = await updateTask(task._id, {
        title: newTitle,
        description: newDesc,
      });

      setTasks(
        tasks.map((t) =>
          t._id === task._id ? res.data : t
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Project Tracker Dashboard</h2>

      {/* ➕ CREATE TASK FORM */}
      <form onSubmit={handleCreate} style={{ marginBottom: "20px" }}>
        <input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      {/* 📋 TASK LIST */}
      <div style={{ display: "flex", gap: "20px" }}>
        {["todo", "in-progress", "done"].map((status) => (
          <div key={status}>
            <h3>{status.toUpperCase()}</h3>

            {tasks
              .filter((t) => t.status === status)
              .map((task) => (
                <div
                  key={task._id}
                  style={{
                    border: "1px solid gray",
                    padding: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <h4>{task.title}</h4>
                  <p>{task.description}</p>

                  <button onClick={() => handleEdit(task)}>
                    ✏️ Edit
                  </button>

                  <button
                    onClick={() => handleDelete(task._id)}
                    style={{ marginLeft: "10px" }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
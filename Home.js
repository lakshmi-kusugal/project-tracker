import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="container">

      {/* 🔷 HERO SECTION */}
      <div className="glass hero">
        <h1>Project Tracker</h1> 
        <p>
          A simple and powerful task management system to manage your work
          using a visual Kanban board.
        </p>

        <div className="hero-buttons">
          <Link to="/register">
            <button className="btn">Get Started</button>
          </Link>

          <Link to="/login">
            <button className="btn secondary">Login</button>
          </Link>
        </div>
      </div>

      {/* 🔷 FEATURES */}
      <div className="section">
        <h2>What You Can Do</h2>

        <div className="grid">
          <div className="glass card">
            <h3>📝 Create Tasks</h3>
            <p>Add tasks with title and description.</p>
          </div>

          <div className="glass card">
            <h3>🔄 Track Progress</h3>
            <p>Move tasks between stages easily.</p>
          </div>

          <div className="glass card">
            <h3>📊 Visual Board</h3>
            <p>Organize tasks in a Kanban layout.</p>
          </div>
        </div>
      </div>

      {/* 🔷 HOW IT WORKS */}
      <div className="section">
        <h2>How It Works</h2>

        <div className="grid">
          <div className="glass card">
            <h3>1️⃣ Sign Up</h3>
            <p>Create your account and log in.</p>
          </div>

          <div className="glass card">
            <h3>2️⃣ Add Tasks</h3>
            <p>Create tasks for your work.</p>
          </div>

          <div className="glass card">
            <h3>3️⃣ Manage</h3>
            <p>Drag tasks and track progress.</p>
          </div>
        </div>
      </div>

      {/* 🔷 USERS */}
      <div className="section">
        <h2>Who Is This For?</h2>

        <div className="grid">
          <div className="glass card">
            <h3>🎓 Students</h3>
            <p>Manage assignments and study plans.</p>
          </div>

          <div className="glass card">
            <h3>👨‍💻 Developers</h3>
            <p>Organize coding tasks and projects.</p>
          </div>

          <div className="glass card">
            <h3>🧑‍💼 Professionals</h3>
            <p>Track daily work efficiently.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;
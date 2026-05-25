import { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("taskflow_data");
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(false);

  const handleAddTask = (task) => {
    const newTask = {
      id: Date.now(),
      title: task.title,
      description: task.description,
      done: false,
    };

    setTasks((prev) => [...prev, newTask]);
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleDone = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  useEffect(() => {
    localStorage.setItem("taskflow_data", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        background: darkMode ? "#1e1e1e" : "#f5f6fa",
        color: darkMode ? "white" : "black",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            textAlign: "center",
            color: darkMode ? "white" : "#2c3e50",
            letterSpacing: "1px",
          }}
        >
                     Dashboard TaskFlow
        </h1>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* STATS */}
      <div
        style={{
          marginBottom: 20,
          padding: 10,
          background: darkMode ? "#333" : "white",
          borderRadius: 10,
        }}
      >
        Total : {tasks.length} | ✔ Done :{" "}
        {tasks.filter((t) => t.done).length}
      </div>

      {/* FORM */}
      <TaskForm onAddTask={handleAddTask} />

      {/* TASKS */}
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onDelete={handleDeleteTask}
          onToggle={toggleDone}
          darkMode={darkMode}
        />
      ))}
    </div>
  );
}

export default Dashboard;
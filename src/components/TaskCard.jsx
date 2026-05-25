function TaskCard({ task, onDelete, onToggle, darkMode }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: 15,
      marginBottom: 10,
      borderRadius: 12,
      background: darkMode ? "#2c2c2c" : "white",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      transition: "0.3s"
    }}>
      <h3 style={{
        textDecoration: task.done ? "line-through" : "none"
      }}>
        {task.title}
      </h3>

      <p>{task.description}</p>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => onToggle(task.id)}>
          {task.done ? "↩ Annuler" : "✔ Terminer"}
        </button>

        <button
          onClick={() => onDelete(task.id)}
          style={{ background: "red", color: "white" }}
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
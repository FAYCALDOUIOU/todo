
export default function TaskItem({ task, onToggleCompleted, onEdit, onDelete }) {
  return (
    <div className={`item ${task.completed ? "itemDone" : ""}`}>
      <div className="itemLeft">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleCompleted(task.id)}
        />

        <div className="itemText">
          <div className="itemTitle">{task.name}</div>
          <div className="itemDesc">{task.description}</div>
        </div>
      </div>

      <div className="itemActions">
        <button className="btn btnSmall" type="button" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button
          className="btn btnSmall btnDanger"
          type="button"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

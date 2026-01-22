import TaskItem from "./TaskItem.jsx";

/**
 * TaskList
 * - Displays list of tasks
 */
export default function TaskList({ tasks, onToggleCompleted, onEdit, onDelete }) {
  if (!tasks.length) {
    return <p className="empty">No tasks to show.</p>;
  }

  return (
    <div className="list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleCompleted={onToggleCompleted}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

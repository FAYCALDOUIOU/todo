import { useEffect, useState } from "react";

/**
 * TaskForm
 * - Used for both adding and editing tasks
 * - Validates name + description (required)
 */
export default function TaskForm({
  mode, // "add" | "edit"
  initialTask, // task object when editing, else null
  onAdd,
  onUpdate,
  onCancelEdit,
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({ name: "", description: "" });

  // When switching to edit mode, preload form with selected task
  useEffect(() => {
    if (mode === "edit" && initialTask) {
      setName(initialTask.name);
      setDescription(initialTask.description);
      setErrors({ name: "", description: "" });
    } else {
      setName("");
      setDescription("");
      setErrors({ name: "", description: "" });
    }
  }, [mode, initialTask]);

  const validate = () => {
    const next = { name: "", description: "" };
    if (!name.trim()) next.name = "Task name is required.";
    if (!description.trim()) next.description = "Description is required.";
    setErrors(next);
    return !next.name && !next.description;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = { name: name.trim(), description: description.trim() };

    if (mode === "edit" && initialTask) {
      onUpdate({ id: initialTask.id, ...payload });
    } else {
      onAdd(payload);
      setName("");
      setDescription("");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="formHeader">
        <h2 className="sectionTitle">
          {mode === "edit" ? "Edit Task" : "Add New Task"}
        </h2>

        {mode === "edit" && (
          <button
            type="button"
            className="btn btnGhost"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>

      <div className="field">
        <label className="label">Task Name</label>
        <input
          className={`input ${errors.name ? "inputError" : ""}`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Study React Router"
        />
        {errors.name && <div className="error">{errors.name}</div>}
      </div>

      <div className="field">
        <label className="label">Description</label>
        <textarea
          className={`textarea ${errors.description ? "inputError" : ""}`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write a short description..."
          rows={3}
        />
        {errors.description && <div className="error">{errors.description}</div>}
      </div>

      <button className="btn btnPrimary" type="submit">
        {mode === "edit" ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}

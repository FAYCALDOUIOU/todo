import { useEffect, useMemo, useState } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import FilterBar from "./components/FilterBar.jsx";

const STORAGE_KEY = "todo_tasks_v1";

/**
 * App (Root)
 * - Loads tasks from localStorage on mount
 * - Persists tasks to localStorage on change
 * - Handles add/edit/delete/toggle complete + filtering
 */
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null); // task object or null
  const [filter, setFilter] = useState("all"); // all | active | completed

  // Load from storage once (on mount)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTasks(JSON.parse(raw));
    } catch {
      // If storage is corrupted, start fresh
      setTasks([]);
    }
  }, []);

  // Save to storage whenever tasks changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const createId = () => {
    // Works in modern browsers; fallback for older ones
    return (crypto?.randomUUID?.() ?? String(Date.now() + Math.random()));
  };

  /** Add a new task */
  const addTask = ({ name, description }) => {
    const newTask = {
      id: createId(),
      name,
      description,
      completed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  /** Start editing */
  const startEdit = (task) => {
    setEditingTask(task);
    // scroll to top so form is visible
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /** Update an existing task */
  const updateTask = ({ id, name, description }) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, name, description, updatedAt: Date.now() } : t
      )
    );
    setEditingTask(null);
  };

  /** Toggle completed */
  const toggleCompleted = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  /** Delete with confirmation */
  const deleteTask = (id) => {
    const ok = window.confirm("Are you sure you want to delete this task?");
    if (!ok) return;
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTask?.id === id) setEditingTask(null);
  };

  /** Cancel editing */
  const cancelEdit = () => setEditingTask(null);

  return (
    <div className="page">
      <div className="app">
        <header className="header">
          <h1 className="title">To-Do List</h1>
          <p className="subtitle">
            Add, edit, complete, and delete tasks — saved automatically.
          </p>
        </header>

        <section className="panel">
          <TaskForm
            mode={editingTask ? "edit" : "add"}
            initialTask={editingTask}
            onAdd={addTask}
            onUpdate={updateTask}
            onCancelEdit={cancelEdit}
          />
        </section>

        <section className="panel">
          <FilterBar
            filter={filter}
            setFilter={setFilter}
            counts={{
              all: tasks.length,
              active: tasks.filter((t) => !t.completed).length,
              completed: tasks.filter((t) => t.completed).length,
            }}
          />

          <TaskList
            tasks={filteredTasks}
            onToggleCompleted={toggleCompleted}
            onEdit={startEdit}
            onDelete={deleteTask}
          />
        </section>
      </div>
    </div>
  );
}

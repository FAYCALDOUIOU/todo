/**
 * FilterBar (Optional feature)
 * - Filters tasks: all / active / completed
 */
export default function FilterBar({ filter, setFilter, counts }) {
  return (
    <div className="filters">
      <button
        className={`chip ${filter === "all" ? "chipActive" : ""}`}
        onClick={() => setFilter("all")}
        type="button"
      >
        All ({counts.all})
      </button>

      <button
        className={`chip ${filter === "active" ? "chipActive" : ""}`}
        onClick={() => setFilter("active")}
        type="button"
      >
        Active ({counts.active})
      </button>

      <button
        className={`chip ${filter === "completed" ? "chipActive" : ""}`}
        onClick={() => setFilter("completed")}
        type="button"
      >
        Completed ({counts.completed})
      </button>
    </div>
  );
}

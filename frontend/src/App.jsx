import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadTasks() {
    try {
      setError("");
      const response = await axios.get(`${API}/tasks`);
      setTasks(response.data);
    } catch {
      setError("Can't reach the backend. Start the backend terminal and check MongoDB.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(event) {
    event.preventDefault();
    if (!title.trim()) return;
    try {
      setSaving(true);
      setError("");
      const response = await axios.post(`${API}/tasks`, {
        title: title.trim(),
        description: description.trim()
      });
      setTasks((current) => [response.data, ...current]);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add task.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleTask(task) {
    try {
      const response = await axios.patch(`${API}/tasks/${task._id}`, {
        completed: !task.completed
      });
      setTasks((current) => current.map((item) => item._id === task._id ? response.data : item));
  } catch (err) {
  console.error("Add Task Error:", err);

  setError(
    err.response?.data?.message ||
    err.message ||
    "Unable to add task."
  );
}
  }

  async function deleteTask(id) {
    try {
      await axios.delete(`${API}/tasks/${id}`);
      setTasks((current) => current.filter((task) => task._id !== id));
    } catch {
      setError("Unable to delete task.");
    }
  }

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  }), [tasks, filter]);

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">✓</span> TaskFlow</a>
        <span className="top-note">Your day, in good order.</span>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">PERSONAL WORKSPACE</p>
          <h1>Make room for<br /><span>what matters.</span></h1>
          <p className="subheading">Capture your tasks, keep your focus, and move forward one step at a time.</p>
        </div>
        <div className="progress-card">
          <span className="progress-label">YOUR PROGRESS</span>
          <strong>{tasks.length ? Math.round(completedCount / tasks.length * 100) : 0}%</strong>
          <div className="progress-track"><div style={{ width: `${tasks.length ? completedCount / tasks.length * 100 : 0}%` }} /></div>
          <small>{completedCount} of {tasks.length} tasks completed</small>
        </div>
      </section>

      <section className="content-grid">
        <form className="add-card" onSubmit={addTask}>
          <div className="section-heading"><div><p className="eyebrow">GET IT OUT OF YOUR HEAD</p><h2>Add a task</h2></div><span className="plus">＋</span></div>
          <label htmlFor="task-title">Task title</label>
          <input id="task-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Finish project documentation" maxLength="120" required />
          <label htmlFor="task-description">Description <span>(optional)</span></label>
          <textarea id="task-description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Add a little more detail..." rows="3" maxLength="1000" />
          <button className="primary-btn" disabled={saving || !title.trim()}>{saving ? "Adding..." : "＋ Add task"}</button>
        </form>

        <section className="tasks-card">
          <div className="section-heading"><div><p className="eyebrow">YOUR WORKLOAD</p><h2>My tasks <span className="count">{tasks.length}</span></h2></div></div>
          <div className="filters">
            {["all", "active", "completed"].map((item) => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item[0].toUpperCase() + item.slice(1)}</button>)}
          </div>
          {error && <div className="error" role="alert">{error}</div>}
          {loading ? <p className="empty">Loading your tasks...</p> : visibleTasks.length === 0 ? (
            <div className="empty-state"><span>✦</span><strong>{tasks.length ? "Nothing in this view" : "A clear start."}</strong><p>{tasks.length ? "Try another filter." : "Add your first task to get moving."}</p></div>
          ) : (
            <div className="task-list">
              {visibleTasks.map((task) => (
                <article className={task.completed ? "task completed" : "task"} key={task._id}>
                  <button className="check" aria-label={task.completed ? "Mark active" : "Mark completed"} onClick={() => toggleTask(task)}>{task.completed ? "✓" : ""}</button>
                  <div className="task-copy"><h3>{task.title}</h3>{task.description && <p>{task.description}</p>}</div>
                  <button className="delete-btn" onClick={() => deleteTask(task._id)} aria-label={`Delete ${task.title}`}>×</button>
                </article>
              ))}
            </div>
          )}
          <button className="refresh-btn" onClick={loadTasks}>↻ Refresh tasks</button>
        </section>
      </section>
      <footer>Small steps add up. Keep going. <span>TaskFlow · MERN project</span></footer>
    </main>
  );
}

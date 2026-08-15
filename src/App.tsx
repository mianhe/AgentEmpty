import { useEffect, useMemo, useState } from 'react'
import './App.css'
import {
  addTask,
  clearCompleted,
  filterTasks,
  getStats,
  removeTask,
  toggleTask,
  type Filter,
  type Task,
} from './tasks'

const STORAGE_KEY = 'agentempty.tasks.v1'

const SEED_TASKS: Task[] = [
  { id: 'seed-1', title: 'Set up the Cloud Agent environment', done: true, createdAt: 1 },
  { id: 'seed-2', title: 'Run the app end to end', done: false, createdAt: 2 },
  { id: 'seed-3', title: 'Ship it', done: false, createdAt: 3 },
]

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return SEED_TASKS
    const parsed = JSON.parse(raw) as Task[]
    return Array.isArray(parsed) ? parsed : SEED_TASKS
  } catch {
    return SEED_TASKS
  }
}

const FILTERS: Filter[] = ['all', 'active', 'completed']

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // Ignore persistence errors (e.g. storage disabled).
    }
  }, [tasks])

  const visible = useMemo(() => filterTasks(tasks, filter), [tasks, filter])
  const stats = useMemo(() => getStats(tasks), [tasks])

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!draft.trim()) return
    setTasks((prev) => addTask(prev, draft))
    setDraft('')
  }

  return (
    <div className="app">
      <main className="card">
        <header className="header">
          <h1>Task Board</h1>
          <p className="subtitle">A tiny demo app for the AgentEmpty Cloud Agent environment.</p>
        </header>

        <div className="progress" aria-label="Completion progress">
          <div className="progress-bar" style={{ width: `${stats.percentComplete}%` }} />
          <span className="progress-label">
            {stats.completed} of {stats.total} done · {stats.percentComplete}%
          </span>
        </div>

        <form className="add-form" onSubmit={handleAdd}>
          <input
            className="add-input"
            type="text"
            value={draft}
            placeholder="Add a task and press Enter…"
            aria-label="New task title"
            onChange={(e) => setDraft(e.target.value)}
          />
          <button className="add-button" type="submit" disabled={!draft.trim()}>
            Add
          </button>
        </form>

        <div className="filters" role="tablist" aria-label="Filter tasks">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={`filter ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <ul className="task-list">
          {visible.length === 0 && (
            <li className="empty">Nothing here yet. Add your first task above.</li>
          )}
          {visible.map((task) => (
            <li key={task.id} className={`task ${task.done ? 'done' : ''}`}>
              <label className="task-main">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => setTasks((prev) => toggleTask(prev, task.id))}
                />
                <span className="task-title">{task.title}</span>
              </label>
              <button
                type="button"
                className="delete"
                aria-label={`Delete ${task.title}`}
                onClick={() => setTasks((prev) => removeTask(prev, task.id))}
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        <footer className="footer">
          <span>{stats.active} active</span>
          <button
            type="button"
            className="clear"
            onClick={() => setTasks((prev) => clearCompleted(prev))}
            disabled={stats.completed === 0}
          >
            Clear completed
          </button>
        </footer>
      </main>
    </div>
  )
}

export default App

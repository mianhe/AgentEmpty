export type Filter = 'all' | 'active' | 'completed'

export interface Task {
  id: string
  title: string
  done: boolean
  createdAt: number
}

export function createTask(title: string): Task {
  return {
    id:
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2),
    title: title.trim(),
    done: false,
    createdAt: Date.now(),
  }
}

export function addTask(tasks: Task[], title: string): Task[] {
  const trimmed = title.trim()
  if (!trimmed) return tasks
  return [createTask(trimmed), ...tasks]
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
}

export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((t) => t.id !== id)
}

export function clearCompleted(tasks: Task[]): Task[] {
  return tasks.filter((t) => !t.done)
}

export function filterTasks(tasks: Task[], filter: Filter): Task[] {
  switch (filter) {
    case 'active':
      return tasks.filter((t) => !t.done)
    case 'completed':
      return tasks.filter((t) => t.done)
    default:
      return tasks
  }
}

export interface TaskStats {
  total: number
  active: number
  completed: number
  percentComplete: number
}

export function getStats(tasks: Task[]): TaskStats {
  const total = tasks.length
  const completed = tasks.filter((t) => t.done).length
  const active = total - completed
  const percentComplete = total === 0 ? 0 : Math.round((completed / total) * 100)
  return { total, active, completed, percentComplete }
}

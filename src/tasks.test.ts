import { describe, expect, it } from 'vitest'
import {
  addTask,
  clearCompleted,
  filterTasks,
  getStats,
  removeTask,
  toggleTask,
  type Task,
} from './tasks'

function makeTasks(): Task[] {
  return [
    { id: 'a', title: 'Write docs', done: false, createdAt: 1 },
    { id: 'b', title: 'Ship feature', done: true, createdAt: 2 },
    { id: 'c', title: 'Review PR', done: false, createdAt: 3 },
  ]
}

describe('addTask', () => {
  it('prepends a new task', () => {
    const result = addTask([], 'First task')
    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('First task')
    expect(result[0].done).toBe(false)
  })

  it('ignores blank titles', () => {
    expect(addTask([], '   ')).toHaveLength(0)
  })

  it('trims whitespace', () => {
    expect(addTask([], '  hello  ')[0].title).toBe('hello')
  })
})

describe('toggleTask', () => {
  it('flips the done flag of the matching task only', () => {
    const result = toggleTask(makeTasks(), 'a')
    expect(result.find((t) => t.id === 'a')?.done).toBe(true)
    expect(result.find((t) => t.id === 'c')?.done).toBe(false)
  })
})

describe('removeTask', () => {
  it('removes the matching task', () => {
    const result = removeTask(makeTasks(), 'b')
    expect(result).toHaveLength(2)
    expect(result.some((t) => t.id === 'b')).toBe(false)
  })
})

describe('clearCompleted', () => {
  it('drops completed tasks', () => {
    const result = clearCompleted(makeTasks())
    expect(result).toHaveLength(2)
    expect(result.every((t) => !t.done)).toBe(true)
  })
})

describe('filterTasks', () => {
  it('filters active', () => {
    expect(filterTasks(makeTasks(), 'active').map((t) => t.id)).toEqual(['a', 'c'])
  })

  it('filters completed', () => {
    expect(filterTasks(makeTasks(), 'completed').map((t) => t.id)).toEqual(['b'])
  })

  it('returns all by default', () => {
    expect(filterTasks(makeTasks(), 'all')).toHaveLength(3)
  })
})

describe('getStats', () => {
  it('computes counts and completion percentage', () => {
    expect(getStats(makeTasks())).toEqual({
      total: 3,
      active: 2,
      completed: 1,
      percentComplete: 33,
    })
  })

  it('handles an empty list', () => {
    expect(getStats([])).toEqual({
      total: 0,
      active: 0,
      completed: 0,
      percentComplete: 0,
    })
  })
})

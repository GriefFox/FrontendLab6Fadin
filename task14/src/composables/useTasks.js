import { ref, watch } from 'vue'

const KEY = 'routing-tasks'
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

const tasks = ref(read())
let nextId = tasks.value.reduce((max, task) => Math.max(max, task.id), 0) + 1

watch(tasks, value => localStorage.setItem(KEY, JSON.stringify(value)), { deep: true })

const asId = id => Number(id)

export function useTasks() {
  const addTask = title => tasks.value.push({ id: nextId++, title, completed: false })
  const deleteTask = id => {
    tasks.value = tasks.value.filter(task => task.id !== asId(id))
  }
  const getTask = id => tasks.value.find(task => task.id === asId(id))
  const toggleTask = id => {
    const task = getTask(id)
    if (task) task.completed = !task.completed
  }

  return { tasks, addTask, deleteTask, toggleTask, getTask }
}

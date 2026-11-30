import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export type Task = {
  id: number
  title: string
  done: boolean
}

const starterTasks: Task[] = [
  { id: 1, title: 'Create a store with defineStore()', done: true },
  { id: 2, title: 'Read reactive state with storeToRefs()', done: false },
  { id: 3, title: 'Move business logic into an action', done: false },
]

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>(starterTasks.map((task) => ({ ...task })))
  const isSyncing = ref(false)
  let nextId = 4

  const completedCount = computed(() => tasks.value.filter((task) => task.done).length)
  const remainingCount = computed(() => tasks.value.length - completedCount.value)
  const completionRate = computed(() =>
    tasks.value.length === 0 ? 0 : Math.round((completedCount.value / tasks.value.length) * 100),
  )

  function addTask(title: string) {
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    tasks.value.unshift({ id: nextId++, title: trimmedTitle, done: false })
  }

  function toggleTask(id: number) {
    const task = tasks.value.find((item) => item.id === id)
    if (task) task.done = !task.done
  }

  function removeTask(id: number) {
    tasks.value = tasks.value.filter((task) => task.id !== id)
  }

  async function syncTasks() {
    isSyncing.value = true
    try {
      await new Promise((resolve) => setTimeout(resolve, 650))
    } finally {
      isSyncing.value = false
    }
  }

  function resetDemo() {
    tasks.value = starterTasks.map((task) => ({ ...task }))
    nextId = 4
  }

  return {
    tasks,
    isSyncing,
    completedCount,
    remainingCount,
    completionRate,
    addTask,
    toggleTask,
    removeTask,
    syncTasks,
    resetDemo,
  }
})

<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTasksStore } from '../stores/tasks'

type TaskFilter = 'all' | 'open' | 'done'

const taskStore = useTasksStore()
const { tasks, isSyncing, completedCount, remainingCount, completionRate } = storeToRefs(taskStore)

const newTask = ref('')
const activeFilter = ref<TaskFilter>('all')
const announcement = ref('')
const filteredTasks = computed(() => {
  if (activeFilter.value === 'open') return tasks.value.filter((task) => !task.done)
  if (activeFilter.value === 'done') return tasks.value.filter((task) => task.done)
  return tasks.value
})

function submitTask() {
  if (!newTask.value.trim()) return

  taskStore.addTask(newTask.value)
  announcement.value = 'Task added to the shared store.'
  newTask.value = ''
}

async function syncStore() {
  await taskStore.syncTasks()
  announcement.value = 'Async demo action finished.'
}
</script>

<template>
  <section id="playground" class="section-block">
    <div class="section-heading">
      <div>
        <div class="eyebrow"><span class="eyebrow-line"></span> TRY IT YOURSELF</div>
        <h2>The live store playground</h2>
        <p>Every interaction updates the Pinia store. No page refresh, no prop drilling.</p>
      </div>
      <span class="live-badge"><span></span> LIVE STORE</span>
    </div>

    <div class="playground-card">
      <div class="playground-top">
        <div class="store-title">
          <span class="store-symbol">◈</span>
          <div><strong>useTasksStore</strong><small>id: 'tasks' · setup store</small></div>
        </div>
        <div class="store-actions">
          <span class="state-chip"><span></span> reactive</span>
          <button class="text-button" type="button" @click="taskStore.resetDemo">Reset demo</button>
        </div>
      </div>

      <div class="playground-body">
        <div class="task-panel">
          <form class="task-form" @submit.prevent="submitTask">
            <label class="sr-only" for="new-task">Add a task</label>
            <span class="input-plus">＋</span>
            <input id="new-task" v-model="newTask" placeholder="Add a task to the store..." />
            <button class="add-button" type="submit">Add task <span>↵</span></button>
          </form>

          <div class="task-toolbar">
            <div class="filter-tabs" aria-label="Filter tasks">
              <button
                v-for="filter in (['all', 'open', 'done'] as const)"
                :key="filter"
                type="button"
                :class="{ selected: activeFilter === filter }"
                @click="activeFilter = filter"
              >{{ filter === 'all' ? 'All tasks' : filter === 'open' ? 'To do' : 'Done' }}</button>
            </div>
            <span class="task-count">{{ filteredTasks.length }} shown</span>
          </div>

          <ul v-if="filteredTasks.length" class="task-list">
            <li v-for="task in filteredTasks" :key="task.id" class="task-row" :class="{ completed: task.done }">
              <button
                class="check-button"
                type="button"
                :aria-label="task.done ? `Mark ${task.title} as not done` : `Complete ${task.title}`"
                :aria-pressed="task.done"
                @click="taskStore.toggleTask(task.id)"
              ><span v-if="task.done">✓</span></button>
              <span class="task-title">{{ task.title }}</span>
              <span class="task-state">{{ task.done ? 'DONE' : 'IN PROGRESS' }}</span>
              <button class="remove-button" type="button" :aria-label="`Remove ${task.title}`" @click="taskStore.removeTask(task.id)">×</button>
            </li>
          </ul>
          <div v-else class="empty-state">Nothing here yet. Add a task or choose another filter.</div>
          <div class="playground-bottom">
            <span><span class="tiny-dot"></span> State is shared wherever this store is used</span>
            <button class="sync-button" type="button" :disabled="isSyncing" @click="syncStore">
              <span :class="{ spinning: isSyncing }">↻</span>
              {{ isSyncing ? 'Syncing...' : 'Run async action' }}
            </button>
          </div>
        </div>

        <aside class="store-inspector">
          <div class="inspector-heading"><span>STATE INSPECTOR</span><span class="inspector-dots">•••</span></div>
          <div class="tree-row"><span class="tree-caret">⌄</span><span class="tree-name">tasks</span><span class="tree-type">Array[{{ tasks.length }}]</span></div>
          <div class="tree-row nested"><span class="tree-caret">⌄</span><span class="tree-name">completedCount</span><span class="tree-value">{{ completedCount }}</span></div>
          <div class="tree-row nested"><span class="tree-caret">⌄</span><span class="tree-name">remainingCount</span><span class="tree-value">{{ remainingCount }}</span></div>
          <div class="tree-row nested"><span class="tree-caret">⌄</span><span class="tree-name">completionRate</span><span class="tree-value">{{ completionRate }}%</span></div>
          <div class="inspector-divider"></div>
          <div class="inspector-note"><span>✦</span><p>Getters stay in sync as state changes. Try checking off a task.</p></div>
          <div class="progress-label"><span>COMPLETION</span><strong>{{ completionRate }}%</strong></div>
          <div class="progress-track"><span :style="{ width: `${completionRate}%` }"></span></div>
        </aside>
      </div>
      <p class="sr-only" aria-live="polite">{{ announcement }}</p>
    </div>
  </section>
</template>

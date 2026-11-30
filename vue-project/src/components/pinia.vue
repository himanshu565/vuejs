<script setup lang="ts">
import { computed, ref } from 'vue'
import { defineStore, storeToRefs } from 'pinia'

type Task = {
  id: number
  title: string
  done: boolean
}

type TaskFilter = 'all' | 'open' | 'done'

const starterTasks: Task[] = [
  { id: 1, title: 'Create a store with defineStore()', done: true },
  { id: 2, title: 'Read reactive state with storeToRefs()', done: false },
  { id: 3, title: 'Move business logic into an action', done: false },
]

const useTasksStore = defineStore('tasks', () => {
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

const codeExamples = {
  state: `const count = ref(0)
const tasks = ref<Task[]>([])

return { count, tasks }`,
  getters: `const completedCount = computed(
  () => tasks.value.filter(task => task.done).length
)

const remainingCount = computed(
  () => tasks.value.length - completedCount.value
)`,
  actions: `function addTask(title: string) {
  const trimmed = title.trim()
  if (!trimmed) return

  tasks.value.unshift({
    id: nextId++,
    title: trimmed,
    done: false
  })
}`,
  component: `const store = useTasksStore()
const { tasks, remainingCount } = storeToRefs(store)

function addFromForm(title: string) {
  store.addTask(title)
}`,
}

type ExampleTab = keyof typeof codeExamples
const selectedExample = ref<ExampleTab>('state')

const exampleTabs: { id: ExampleTab; label: string }[] = [
  { id: 'state', label: 'State' },
  { id: 'getters', label: 'Getters' },
  { id: 'actions', label: 'Actions' },
  { id: 'component', label: 'In a component' },
]

const vueConcepts = [
  {
    number: '01',
    title: 'Single-file components',
    description: 'Keep template, TypeScript logic, and component styles together in a .vue file.',
    tags: ['<script setup>', 'SFC'],
  },
  {
    number: '02',
    title: 'Reactivity & computed',
    description: 'ref() makes values reactive; computed() derives values and updates efficiently.',
    tags: ['ref()', 'computed()'],
  },
  {
    number: '03',
    title: 'Templates & directives',
    description: 'Bind data, loop lists, toggle UI, and listen for events declaratively.',
    tags: ['v-bind', 'v-for', 'v-if', '@click'],
  },
  {
    number: '04',
    title: 'Forms & events',
    description: 'v-model synchronizes form input; event handlers call store actions.',
    tags: ['v-model', 'events'],
  },
  {
    number: '05',
    title: 'Watchers & lifecycle',
    description: 'Use watch() for side effects and onMounted() for work after rendering.',
    tags: ['watch()', 'onMounted()'],
  },
  {
    number: '06',
    title: 'Components & composables',
    description: 'Compose reusable UI and logic; share app-wide state through a store.',
    tags: ['props / emits', 'composables'],
  },
]

const piniaConcepts = [
  {
    title: 'Stores & state',
    description: 'defineStore() creates a named store. State is reactive and can be changed directly.',
    icon: 'S',
  },
  {
    title: 'Getters',
    description: 'Computed values derived from store state. They are cached until dependencies change.',
    icon: 'G',
  },
  {
    title: 'Actions',
    description: 'Methods for business logic, mutations, and async work such as API requests.',
    icon: 'A',
  },
  {
    title: 'storeToRefs()',
    description: 'Destructure state and getters while keeping their reactivity intact.',
    icon: '↗',
  },
  {
    title: 'Devtools & plugins',
    description: 'Inspect state and action history; plugins can add capabilities like persistence.',
    icon: '⚙',
  },
  {
    title: 'SSR & testing',
    description: 'Create a Pinia instance per server request and test stores independently.',
    icon: '✓',
  },
]
</script>

<template>
  <div class="guide-shell">
    <aside class="sidebar">
      <a class="brand" href="#overview" aria-label="Pinia and Vue guide home">
        <span class="brand-mark">P</span>
        <span class="brand-name">state<span>craft</span></span>
      </a>

      <div class="sidebar-label">LEARNING PATH</div>
      <nav class="side-nav" aria-label="Learning path">
        <a class="nav-link active" href="#overview"><span class="nav-icon">⌂</span> Overview</a>
        <a class="nav-link" href="#playground"><span class="nav-icon">◈</span> Live playground</a>
        <a class="nav-link" href="#pinia"><span class="nav-icon">◉</span> Pinia fundamentals</a>
        <a class="nav-link" href="#vue"><span class="nav-icon">⌘</span> Vue essentials</a>
        <a class="nav-link" href="#next-steps"><span class="nav-icon">↗</span> Beyond the basics</a>
      </nav>

      <div class="sidebar-card">
        <div class="sidebar-card-icon">✦</div>
        <strong>Learn by building</strong>
        <p>Try the task board and watch your store update in real time.</p>
        <a href="#playground">Open playground <span>→</span></a>
      </div>

      <div class="sidebar-footer">
        <span class="online-dot"></span>
        Vue 3 · Composition API
      </div>
    </aside>

    <main class="main-content">
      <header class="topbar">
        <div class="breadcrumb">Learning path <span>/</span> State management</div>
        <div class="topbar-meta">
          <span class="version-pill"><span></span> Vue 3</span>
          <span class="version-pill pinia-pill"><span></span> Pinia</span>
        </div>
      </header>

      <div class="page-content">
        <section id="overview" class="hero">
          <div class="hero-copy">
            <div class="eyebrow"><span class="eyebrow-line"></span> THE VUE STATE MANAGEMENT GUIDE</div>
            <h1>Build reactive apps.<br /><span>Think in stores.</span></h1>
            <p class="hero-description">
              A hands-on guide to Vue 3 and Pinia—from reactive fundamentals to scalable state
              architecture. Learn the concepts, then see them work.
            </p>
            <a class="primary-button" href="#playground">Explore the playground <span>↓</span></a>
          </div>
          <div class="hero-art" aria-hidden="true">
            <div class="orbit orbit-one"></div>
            <div class="orbit orbit-two"></div>
            <div class="orbit orbit-three"></div>
            <div class="art-center"><span>V</span><i>+</i><span>P</span></div>
            <span class="orbit-dot dot-one"></span>
            <span class="orbit-dot dot-two"></span>
            <span class="orbit-dot dot-three"></span>
            <div class="art-caption">one source of truth</div>
          </div>
        </section>

        <section class="summary-row" aria-label="Live store summary">
          <article class="summary-card">
            <span class="summary-icon violet">▤</span>
            <div><span class="summary-label">IN THE STORE</span><strong>{{ tasks.length }} <small>tasks</small></strong></div>
            <span class="summary-trend">reactive</span>
          </article>
          <article class="summary-card">
            <span class="summary-icon mint">✓</span>
            <div><span class="summary-label">COMPLETED</span><strong>{{ completedCount }} <small>done</small></strong></div>
            <span class="summary-trend">{{ completionRate }}% complete</span>
          </article>
          <article class="summary-card">
            <span class="summary-icon amber">◷</span>
            <div><span class="summary-label">STILL TO DO</span><strong>{{ remainingCount }} <small>open</small></strong></div>
            <span class="summary-trend">across components</span>
          </article>
        </section>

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

        <section id="pinia" class="section-block">
          <div class="section-heading compact-heading">
            <div>
              <div class="eyebrow"><span class="eyebrow-line"></span> THE BUILDING BLOCKS</div>
              <h2>Pinia, piece by piece</h2>
              <p>Four ideas power most stores. Switch tabs to explore the code.</p>
            </div>
          </div>
          <div class="anatomy-grid">
            <div class="code-card">
              <div class="code-card-top">
                <div class="code-dots"><i></i><i></i><i></i><span>tasks.store.ts</span></div>
                <span class="code-lang">TYPESCRIPT</span>
              </div>
              <div class="code-tabs" role="tablist" aria-label="Store code examples">
                <button
                  v-for="tab in exampleTabs"
                  :key="tab.id"
                  type="button"
                  role="tab"
                  :aria-selected="selectedExample === tab.id"
                  :class="{ current: selectedExample === tab.id }"
                  @click="selectedExample = tab.id"
                >{{ tab.label }}</button>
              </div>
              <pre class="code-content"><code>{{ codeExamples[selectedExample] }}</code></pre>
              <div class="code-footer"><span>●</span> Composition API store</div>
            </div>
            <div class="concept-list">
              <article class="concept-row">
                <span class="concept-number">01</span>
                <div><h3>State</h3><p>The source of truth. In setup stores, return refs so Pinia can track and expose state.</p></div>
              </article>
              <article class="concept-row">
                <span class="concept-number">02</span>
                <div><h3>Getters</h3><p>Derived state made with computed(). They’re reactive and cached like Vue computed values.</p></div>
              </article>
              <article class="concept-row">
                <span class="concept-number">03</span>
                <div><h3>Actions</h3><p>Business logic lives here. Actions can be synchronous, asynchronous, and call other actions.</p></div>
              </article>
              <article class="concept-row">
                <span class="concept-number">04</span>
                <div><h3>Store usage</h3><p>Call the store in setup. Use storeToRefs() when destructuring state or getters.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section id="vue" class="section-block vue-section">
          <div class="section-heading">
            <div>
              <div class="eyebrow"><span class="eyebrow-line"></span> THE UI LAYER</div>
              <h2>Vue concepts in the mix</h2>
              <p>Pinia works with Vue’s reactivity and component model—not instead of them.</p>
            </div>
            <span class="vue-mark">V</span>
          </div>
          <div class="vue-grid">
            <article v-for="concept in vueConcepts" :key="concept.number" class="vue-card">
              <span class="vue-card-number">{{ concept.number }}</span>
              <h3>{{ concept.title }}</h3>
              <p>{{ concept.description }}</p>
              <div class="tag-row"><span v-for="tag in concept.tags" :key="tag">{{ tag }}</span></div>
            </article>
          </div>
        </section>

        <section class="section-block pinia-section">
          <div class="section-heading">
            <div>
              <div class="eyebrow"><span class="eyebrow-line"></span> PINIA TOOLKIT</div>
              <h2>More than state and actions</h2>
              <p>Everything you need to grow from a small app to a production-ready architecture.</p>
            </div>
          </div>
          <div class="pinia-grid">
            <article v-for="concept in piniaConcepts" :key="concept.title" class="pinia-card">
              <span class="pinia-icon">{{ concept.icon }}</span>
              <h3>{{ concept.title }}</h3>
              <p>{{ concept.description }}</p>
            </article>
          </div>
        </section>

        <section id="next-steps" class="next-steps">
          <div class="next-steps-copy">
            <div class="eyebrow"><span class="eyebrow-line"></span> READY FOR WHAT’S NEXT?</div>
            <h2>Keep the state simple.<br /><span>Make the app yours.</span></h2>
            <p>Split stores by domain, add plugins when you need them, and test your business logic independently.</p>
          </div>
          <div class="next-steps-points">
            <div><span>01</span><p><strong>Organize by feature</strong><small>Use focused stores for separate domains.</small></p></div>
            <div><span>02</span><p><strong>Persist intentionally</strong><small>Persistence is added with a plugin or your own subscription logic.</small></p></div>
            <div><span>03</span><p><strong>Inspect with devtools</strong><small>Trace actions and state changes while developing.</small></p></div>
          </div>
          <a class="back-to-top" href="#overview" aria-label="Back to top">↑</a>
        </section>

        <footer class="page-footer">
          <a class="footer-brand" href="#overview"><span class="brand-mark">P</span> statecraft</a>
          <span>Built with Vue 3 + Pinia <span class="footer-heart">♥</span></span>
          <a href="#overview">Back to overview ↑</a>
        </footer>
      </div>
    </main>
  </div>
</template>

<style>
:root {
  font-family: 'DM Sans', sans-serif;
  color: #e6e9f2;
  background: #101117;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-optical-sizing: auto;
  font-weight: 400;
}

* { box-sizing: border-box; }
html { min-width: 360px; scroll-behavior: smooth; }
body { margin: 0; min-width: 360px; min-height: 100vh; background: #101117; }
button, input { font: inherit; }
button, a { -webkit-tap-highlight-color: transparent; }
button:focus-visible, a:focus-visible, input:focus-visible { outline: 2px solid #9c86ff; outline-offset: 3px; }
.guide-shell { min-height: 100vh; background: #101117; }
.sidebar { position: fixed; inset: 0 auto 0 0; z-index: 4; display: flex; width: 248px; flex-direction: column; padding: 28px 18px 20px; border-right: 1px solid #242630; background: #13141b; }
.brand { display: flex; align-items: center; gap: 10px; padding: 0 8px; color: inherit; text-decoration: none; }
.brand-mark { display: grid; width: 33px; height: 33px; place-items: center; border-radius: 10px; background: linear-gradient(135deg, #a18bff, #7553e8); color: white; font-family: Manrope, sans-serif; font-size: 19px; font-weight: 800; box-shadow: 0 5px 16px #845eff44; }
.brand-name { color: #f0eff8; font-family: Manrope, sans-serif; font-size: 16px; font-weight: 800; letter-spacing: -.5px; }
.brand-name span { color: #a78eff; }
.sidebar-label { margin: 48px 9px 13px; color: #777987; font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 1.25px; }
.side-nav { display: grid; gap: 5px; }
.nav-link { display: flex; min-height: 41px; align-items: center; gap: 12px; padding: 0 11px; border-radius: 8px; color: #a1a2ad; font-size: 12px; text-decoration: none; transition: .18s ease; }
.nav-link:hover, .nav-link.active { background: #24212f; color: #c1acff; }
.nav-link.active { box-shadow: inset 2px 0 #9c7dff; }
.nav-icon { display: grid; width: 17px; place-items: center; color: #aaa4c6; font-size: 15px; }
.sidebar-card { margin-top: auto; padding: 16px 14px; border: 1px solid #302d40; border-radius: 11px; background: linear-gradient(145deg, #211d2c, #191820); }
.sidebar-card-icon { display: grid; width: 26px; height: 26px; place-items: center; margin-bottom: 12px; border-radius: 7px; background: #382e53; color: #c1a8ff; }
.sidebar-card strong { color: #eeeaf7; font-size: 12px; font-weight: 600; }
.sidebar-card p { margin: 7px 0 13px; color: #9c9aa8; font-size: 11px; line-height: 1.65; }
.sidebar-card a { color: #b7a0ff; font-size: 10px; text-decoration: none; }
.sidebar-card a span { padding-left: 5px; }
.sidebar-footer { display: flex; align-items: center; gap: 8px; margin: 18px 5px 0; color: #777987; font-family: 'DM Mono', monospace; font-size: 9px; }
.online-dot, .live-badge span, .state-chip span { width: 6px; height: 6px; border-radius: 50%; background: #73d5ad; box-shadow: 0 0 9px #73d5ad66; }
.main-content { min-height: 100vh; margin-left: 248px; }
.topbar { position: sticky; top: 0; z-index: 3; display: flex; height: 58px; align-items: center; justify-content: space-between; padding: 0 5.2%; border-bottom: 1px solid #242630; background: #101117eF; backdrop-filter: blur(14px); }
.breadcrumb { color: #858793; font-size: 11px; }
.breadcrumb span { padding: 0 8px; color: #494a55; }
.topbar-meta { display: flex; gap: 8px; }
.version-pill { display: flex; align-items: center; gap: 6px; padding: 5px 8px; border: 1px solid #273d35; border-radius: 5px; color: #9bcdb5; font-family: 'DM Mono', monospace; font-size: 9px; }
.version-pill span { width: 5px; height: 5px; border-radius: 50%; background: #55c69c; }
.pinia-pill { border-color: #3a3047; color: #c1a7f3; }
.pinia-pill span { background: #a48adf; }
.page-content { width: min(1120px, 100%); margin: 0 auto; padding: 0 5.2%; }
.hero { position: relative; display: flex; min-height: 344px; align-items: center; justify-content: space-between; overflow: hidden; padding: 58px 0 42px; border-bottom: 1px solid #242630; }
.hero-copy { position: relative; z-index: 1; max-width: 570px; }
.eyebrow { display: flex; align-items: center; gap: 9px; color: #a994ed; font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 1.25px; }
.eyebrow-line { display: inline-block; width: 17px; height: 1px; background: #a58af2; }
h1, h2, h3, p { margin-top: 0; }
.hero h1 { margin: 19px 0 14px; color: #f3f2f8; font-family: Manrope, sans-serif; font-size: clamp(36px, 4vw, 53px); font-weight: 700; letter-spacing: -2.7px; line-height: 1.13; }
.hero h1 span, .next-steps h2 span { color: #a48bfa; }
.hero-description { max-width: 485px; margin-bottom: 22px; color: #999ba8; font-size: 12px; line-height: 1.8; }
.primary-button { display: inline-flex; height: 36px; align-items: center; gap: 18px; padding: 0 13px; border: 1px solid #a68dff; border-radius: 6px; background: #9b7bf4; color: #17131f; font-size: 10px; font-weight: 700; text-decoration: none; transition: .2s ease; }
.primary-button:hover { background: #b29eff; transform: translateY(-1px); }
.primary-button span { font-size: 14px; }
.hero-art { position: relative; display: grid; width: 260px; height: 245px; flex: 0 0 260px; place-items: center; margin-right: 4%; }
.orbit { position: absolute; border: 1px solid #353244; border-radius: 50%; transform: rotate(-25deg); }
.orbit-one { width: 225px; height: 95px; }
.orbit-two { width: 200px; height: 155px; transform: rotate(45deg); }
.orbit-three { width: 155px; height: 212px; transform: rotate(68deg); }
.art-center { display: flex; width: 87px; height: 87px; align-items: center; justify-content: center; gap: 5px; border: 1px solid #49405e; border-radius: 25px; background: linear-gradient(145deg, #292338, #1a1923); box-shadow: 0 10px 40px #0006; color: #d3c7ff; font-family: Manrope, sans-serif; font-size: 23px; font-weight: 800; transform: rotate(-8deg); }
.art-center i { color: #8270bc; font-size: 15px; font-style: normal; }
.orbit-dot { position: absolute; width: 8px; height: 8px; border: 2px solid #17151e; border-radius: 50%; background: #b59eff; box-shadow: 0 0 14px #b59eff; }
.dot-one { top: 34px; right: 51px; }
.dot-two { bottom: 40px; left: 30px; background: #75d9b2; box-shadow: 0 0 14px #75d9b2; }
.dot-three { top: 56px; left: 32px; width: 6px; height: 6px; background: #f3c477; box-shadow: 0 0 12px #f3c477; }
.art-caption { position: absolute; right: 1px; bottom: 3px; color: #777684; font-family: 'DM Mono', monospace; font-size: 8px; letter-spacing: .5px; }
.summary-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 13px; padding: 21px 0 37px; }
.summary-card { display: flex; min-height: 73px; align-items: center; gap: 11px; padding: 12px; border: 1px solid #282a34; border-radius: 8px; background: #16171f; }
.summary-icon { display: grid; width: 31px; height: 31px; flex: 0 0 31px; place-items: center; border-radius: 8px; font-size: 14px; }
.summary-icon.violet { background: #302741; color: #c2aaff; }
.summary-icon.mint { background: #20352f; color: #86d9b6; }
.summary-icon.amber { background: #383027; color: #eac58b; }
.summary-card > div { display: grid; gap: 3px; }
.summary-label { color: #858692; font-family: 'DM Mono', monospace; font-size: 8px; letter-spacing: .8px; }
.summary-card strong { color: #e8e7ef; font-family: Manrope, sans-serif; font-size: 17px; font-weight: 700; line-height: 1.1; }
.summary-card strong small { color: #9798a4; font-family: 'DM Sans', sans-serif; font-size: 10px; font-weight: 400; }
.summary-trend { margin-left: auto; color: #767886; font-size: 9px; white-space: nowrap; }
.section-block { padding: 17px 0 42px; scroll-margin-top: 72px; }
.section-heading { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 17px; }
.section-heading h2 { margin: 9px 0 5px; color: #f1f0f7; font-family: Manrope, sans-serif; font-size: 22px; font-weight: 700; letter-spacing: -.8px; }
.section-heading p { margin-bottom: 0; color: #8e909c; font-size: 11px; line-height: 1.6; }
.live-badge { display: inline-flex; align-items: center; gap: 7px; padding: 6px 8px; border: 1px solid #2a473c; border-radius: 5px; color: #86c9a9; font-family: 'DM Mono', monospace; font-size: 8px; letter-spacing: .8px; }
.live-badge span { width: 5px; height: 5px; }
.playground-card { overflow: hidden; border: 1px solid #2a2b36; border-radius: 9px; background: #171820; }
.playground-top { display: flex; height: 58px; align-items: center; justify-content: space-between; padding: 0 17px; border-bottom: 1px solid #292a34; }
.store-title { display: flex; align-items: center; gap: 9px; }
.store-symbol { display: grid; width: 28px; height: 28px; place-items: center; border: 1px solid #453967; border-radius: 7px; background: #29233a; color: #c0aaff; font-size: 17px; }
.store-title div { display: grid; gap: 2px; }
.store-title strong { color: #e4e2eb; font-family: 'DM Mono', monospace; font-size: 10px; font-weight: 500; }
.store-title small { color: #777986; font-family: 'DM Mono', monospace; font-size: 8px; }
.store-actions { display: flex; align-items: center; gap: 18px; }
.state-chip { display: flex; align-items: center; gap: 6px; color: #86c9a9; font-family: 'DM Mono', monospace; font-size: 8px; }
.text-button { padding: 5px 0; border: 0; background: none; color: #92939e; cursor: pointer; font-size: 9px; }
.text-button:hover { color: #c3adff; }
.playground-body { display: grid; grid-template-columns: minmax(0, 1fr) 220px; }
.task-panel { min-width: 0; padding: 17px; border-right: 1px solid #292a34; }
.task-form { display: flex; height: 38px; align-items: center; gap: 9px; padding: 0 5px 0 11px; border: 1px solid #353642; border-radius: 6px; background: #121319; }
.input-plus { color: #a78ff3; font-size: 19px; line-height: 1; }
.task-form input { width: 100%; min-width: 0; border: 0; outline: 0; background: transparent; color: #e3e1ec; font-size: 10px; }
.task-form input::placeholder { color: #70717d; }
.add-button { display: flex; height: 27px; flex: 0 0 auto; align-items: center; gap: 10px; padding: 0 9px; border: 0; border-radius: 4px; background: #9474e9; color: #17131f; cursor: pointer; font-size: 9px; font-weight: 700; }
.add-button:hover { background: #ad97f4; }
.add-button span { font-family: 'DM Mono', monospace; font-size: 8px; }
.task-toolbar { display: flex; align-items: center; justify-content: space-between; margin: 17px 0 8px; }
.filter-tabs { display: flex; gap: 3px; }
.filter-tabs button { padding: 6px 9px; border: 0; border-radius: 4px; background: transparent; color: #858692; cursor: pointer; font-size: 9px; }
.filter-tabs button:hover, .filter-tabs button.selected { background: #2a2736; color: #c2adff; }
.task-count { color: #777986; font-family: 'DM Mono', monospace; font-size: 8px; }
.task-list { display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; }
.task-row { display: flex; min-height: 38px; align-items: center; gap: 9px; border-bottom: 1px solid #252630; }
.check-button { display: grid; width: 15px; height: 15px; flex: 0 0 15px; place-items: center; padding: 0; border: 1px solid #555666; border-radius: 4px; background: none; color: #14151a; cursor: pointer; font-size: 10px; }
.task-row.completed .check-button { border-color: #6bc7a0; background: #6bc7a0; }
.task-title { overflow: hidden; color: #c5c5ce; font-size: 10px; text-overflow: ellipsis; white-space: nowrap; }
.completed .task-title { color: #777984; text-decoration: line-through; }
.task-state { margin-left: auto; color: #d4ae70; font-family: 'DM Mono', monospace; font-size: 7px; letter-spacing: .3px; white-space: nowrap; }
.completed .task-state { color: #74bf9c; }
.remove-button { width: 19px; height: 24px; padding: 0; border: 0; background: transparent; color: #777984; cursor: pointer; font-size: 17px; }
.remove-button:hover { color: #ff828c; }
.empty-state { padding: 24px 10px; color: #858692; font-size: 10px; text-align: center; }
.playground-bottom { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 12px; color: #777984; font-size: 8px; }
.playground-bottom > span { display: flex; align-items: center; gap: 6px; }
.tiny-dot { width: 5px; height: 5px; border-radius: 50%; background: #86c9a9; }
.sync-button { display: flex; align-items: center; gap: 6px; padding: 5px 7px; border: 1px solid #363342; border-radius: 4px; background: #211e2a; color: #bda9f4; cursor: pointer; font-size: 8px; }
.sync-button:hover { background: #2c263b; }
.sync-button:disabled { cursor: wait; opacity: .7; }
.sync-button span { font-size: 13px; line-height: 1; }
.spinning { animation: spin .7s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.store-inspector { padding: 17px 14px; background: #14151c; }
.inspector-heading { display: flex; justify-content: space-between; margin: 1px 0 16px; color: #858692; font-family: 'DM Mono', monospace; font-size: 8px; letter-spacing: .8px; }
.inspector-dots { color: #686a77; letter-spacing: 2px; }
.tree-row { display: flex; align-items: center; gap: 7px; min-height: 24px; color: #aaaab5; font-family: 'DM Mono', monospace; font-size: 8px; }
.tree-row.nested { padding-left: 15px; }
.tree-caret { color: #777987; }
.tree-name { color: #b7b6c1; }
.tree-type { margin-left: auto; color: #8e81b2; }
.tree-value { margin-left: auto; color: #7fd0a9; }
.inspector-divider { height: 1px; margin: 13px 0; background: #292a34; }
.inspector-note { display: flex; gap: 8px; color: #b99df5; }
.inspector-note > span { font-size: 11px; }
.inspector-note p { margin: 0; color: #898a96; font-size: 8px; line-height: 1.6; }
.progress-label { display: flex; justify-content: space-between; margin-top: 17px; color: #81828e; font-family: 'DM Mono', monospace; font-size: 7px; letter-spacing: .5px; }
.progress-label strong { color: #bba8f1; font-weight: 500; }
.progress-track { height: 4px; overflow: hidden; margin-top: 7px; border-radius: 4px; background: #2c2936; }
.progress-track span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #8363dc, #b29aff); transition: width .25s ease; }
.compact-heading { margin-bottom: 18px; }
.anatomy-grid { display: grid; grid-template-columns: 1.08fr .92fr; gap: 17px; }
.code-card { overflow: hidden; border: 1px solid #2a2b36; border-radius: 8px; background: #15161e; }
.code-card-top { display: flex; height: 39px; align-items: center; justify-content: space-between; padding: 0 13px; border-bottom: 1px solid #292a34; }
.code-dots { display: flex; align-items: center; gap: 5px; }
.code-dots i { width: 6px; height: 6px; border-radius: 50%; background: #e77e83; }
.code-dots i:nth-child(2) { background: #e5bc70; }
.code-dots i:nth-child(3) { background: #70c795; }
.code-dots span { margin-left: 6px; color: #a0a0aa; font-family: 'DM Mono', monospace; font-size: 8px; }
.code-lang { color: #777986; font-family: 'DM Mono', monospace; font-size: 7px; letter-spacing: .6px; }
.code-tabs { display: flex; gap: 14px; padding: 0 13px; border-bottom: 1px solid #292a34; }
.code-tabs button { position: relative; height: 34px; padding: 0; border: 0; background: none; color: #82838e; cursor: pointer; font-size: 9px; }
.code-tabs button.current { color: #c2abff; }
.code-tabs button.current::after { position: absolute; right: 0; bottom: -1px; left: 0; height: 2px; background: #a88cf6; content: ''; }
.code-content { min-height: 142px; overflow: auto; margin: 0; padding: 17px 15px; color: #c7c1d9; font-family: 'DM Mono', monospace; font-size: 9px; line-height: 1.8; white-space: pre-wrap; }
.code-content code { font-family: inherit; }
.code-footer { display: flex; align-items: center; gap: 7px; padding: 9px 13px; border-top: 1px solid #292a34; color: #777986; font-family: 'DM Mono', monospace; font-size: 8px; }
.code-footer span { color: #a890f4; font-size: 9px; }
.concept-list { display: grid; align-content: center; gap: 2px; }
.concept-row { display: flex; gap: 12px; padding: 10px 5px; border-bottom: 1px solid #252630; }
.concept-number { padding-top: 1px; color: #a78ce9; font-family: 'DM Mono', monospace; font-size: 9px; }
.concept-row h3 { margin: 0 0 4px; color: #d9d8e1; font-size: 11px; font-weight: 600; }
.concept-row p { margin: 0; color: #898a96; font-size: 9px; line-height: 1.65; }
.vue-section { border-top: 1px solid #252630; }
.vue-mark { display: grid; width: 30px; height: 30px; place-items: center; border: 1px solid #315345; border-radius: 8px; background: #1b2b26; color: #80d5ad; font-family: Manrope, sans-serif; font-size: 15px; font-weight: 800; }
.vue-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.vue-card { min-height: 130px; padding: 13px; border: 1px solid #292b34; border-radius: 7px; background: #16171f; }
.vue-card-number { color: #7acda6; font-family: 'DM Mono', monospace; font-size: 8px; }
.vue-card h3 { margin: 8px 0 5px; color: #dfdee7; font-size: 11px; font-weight: 600; }
.vue-card p { min-height: 31px; margin: 0 0 10px; color: #8e909c; font-size: 9px; line-height: 1.6; }
.tag-row { display: flex; flex-wrap: wrap; gap: 4px; }
.tag-row span { padding: 3px 5px; border: 1px solid #2e4039; border-radius: 3px; color: #91c9ac; font-family: 'DM Mono', monospace; font-size: 7px; }
.pinia-section { border-top: 1px solid #252630; }
.pinia-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; }
.pinia-card { min-height: 120px; padding: 13px; border: 1px solid #2b2a37; border-radius: 7px; background: linear-gradient(145deg, #191820, #16171f); }
.pinia-icon { display: grid; width: 23px; height: 23px; place-items: center; border-radius: 6px; background: #302840; color: #c1a7f4; font-family: 'DM Mono', monospace; font-size: 10px; }
.pinia-card h3 { margin: 9px 0 5px; color: #dedce7; font-size: 10px; font-weight: 600; }
.pinia-card p { margin: 0; color: #8e909c; font-size: 9px; line-height: 1.6; }
.next-steps { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 30px; margin: 10px 0 30px; padding: 26px 28px; border: 1px solid #393149; border-radius: 9px; background: radial-gradient(ellipse at 2% 5%, #322845 0, #211e2b 43%, #1a1a22 100%); scroll-margin-top: 75px; }
.next-steps-copy { max-width: 380px; }
.next-steps h2 { margin: 13px 0 9px; color: #f0eef6; font-family: Manrope, sans-serif; font-size: 22px; font-weight: 700; letter-spacing: -.7px; line-height: 1.3; }
.next-steps-copy p { margin: 0; color: #9997a4; font-size: 10px; line-height: 1.7; }
.next-steps-points { display: grid; min-width: 250px; gap: 11px; }
.next-steps-points > div { display: flex; align-items: flex-start; gap: 10px; }
.next-steps-points > div > span { display: grid; width: 20px; height: 20px; flex: 0 0 20px; place-items: center; border: 1px solid #504564; border-radius: 5px; color: #b9a2f1; font-family: 'DM Mono', monospace; font-size: 8px; }
.next-steps-points p { display: grid; gap: 2px; margin: 0; }
.next-steps-points strong { color: #d9d6e1; font-size: 9px; font-weight: 600; }
.next-steps-points small { color: #9997a4; font-size: 8px; line-height: 1.4; }
.back-to-top { position: absolute; right: 13px; bottom: 13px; display: grid; width: 22px; height: 22px; place-items: center; border: 1px solid #514865; border-radius: 5px; color: #c4b1f3; text-decoration: none; }
.page-footer { display: flex; min-height: 54px; align-items: center; justify-content: space-between; border-top: 1px solid #242630; color: #7d7e89; font-size: 8px; }
.footer-brand { display: flex; align-items: center; gap: 7px; color: #bcb9c8; font-family: Manrope, sans-serif; font-size: 9px; font-weight: 700; text-decoration: none; }
.footer-brand .brand-mark { width: 22px; height: 22px; border-radius: 6px; font-size: 13px; }
.footer-heart { color: #b38ef5; }
.page-footer > a:last-child { color: #8d8a9b; text-decoration: none; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; clip-path: inset(50%); }

@media (max-width: 1050px) {
  .sidebar { width: 210px; }
  .main-content { margin-left: 210px; }
  .hero-art { width: 220px; flex-basis: 220px; margin-right: 0; transform: scale(.85); }
  .summary-trend { display: none; }
}
@media (max-width: 800px) {
  .sidebar { position: static; width: auto; height: auto; padding: 13px 5%; border-right: 0; border-bottom: 1px solid #242630; }
  .sidebar-label, .sidebar-card, .sidebar-footer { display: none; }
  .side-nav { display: flex; overflow: auto; gap: 3px; margin-top: 13px; }
  .nav-link { min-height: 32px; flex: 0 0 auto; padding: 0 9px; font-size: 10px; }
  .nav-icon { display: none; }
  .main-content { margin-left: 0; }
  .topbar { height: 46px; }
  .hero { min-height: 300px; }
  .hero-art { position: absolute; right: 0; opacity: .28; }
  .hero-copy { max-width: 590px; }
  .playground-body { grid-template-columns: minmax(0, 1fr) 195px; }
}
@media (max-width: 600px) {
  .page-content { padding: 0 5%; }
  .topbar { padding: 0 5%; }
  .breadcrumb { font-size: 9px; }
  .version-pill { padding: 4px 6px; font-size: 8px; }
  .hero { min-height: 285px; padding: 39px 0; }
  .hero h1 { font-size: 39px; }
  .hero-description { max-width: 390px; font-size: 11px; }
  .hero-art { right: -85px; transform: scale(.7); }
  .summary-row { gap: 7px; padding-bottom: 28px; }
  .summary-card { min-height: 67px; gap: 7px; padding: 8px; }
  .summary-icon { width: 25px; height: 25px; flex-basis: 25px; font-size: 11px; }
  .summary-label { font-size: 7px; }
  .summary-card strong { font-size: 15px; }
  .summary-card strong small { font-size: 8px; }
  .section-heading h2 { font-size: 20px; }
  .section-heading p { max-width: 370px; font-size: 10px; }
  .playground-body { display: block; }
  .task-panel { border-right: 0; }
  .store-inspector { border-top: 1px solid #292a34; }
  .inspector-heading { margin-bottom: 10px; }
  .tree-row { display: inline-flex; margin-right: 13px; }
  .tree-row.nested { padding-left: 0; }
  .inspector-divider, .inspector-note { display: none; }
  .progress-label { margin-top: 9px; }
  .anatomy-grid { grid-template-columns: 1fr; }
  .vue-grid, .pinia-grid { grid-template-columns: repeat(2, 1fr); }
  .next-steps { align-items: flex-start; flex-direction: column; padding: 22px 18px; }
  .next-steps-points { width: 100%; }
}
@media (max-width: 410px) {
  .topbar-meta { gap: 4px; }
  .summary-card { flex-wrap: wrap; align-content: center; }
  .summary-card > div { gap: 2px; }
  .task-state { display: none; }
  .vue-grid, .pinia-grid { grid-template-columns: 1fr; }
  .vue-card, .pinia-card { min-height: auto; }
  .vue-card p { min-height: 0; }
  .page-footer { gap: 7px; font-size: 7px; }
  .page-footer > a:last-child { display: none; }
}
</style>

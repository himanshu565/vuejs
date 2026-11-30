<script setup lang="ts">
import { ref } from 'vue'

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
</script>

<template>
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
</template>

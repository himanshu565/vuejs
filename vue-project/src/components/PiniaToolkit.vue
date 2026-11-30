<script setup lang="ts">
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
</template>

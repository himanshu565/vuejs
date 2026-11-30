<script setup lang="ts">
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
</script>

<template>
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
</template>

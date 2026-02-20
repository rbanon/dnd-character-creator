<template>
  <section class="about-section">
    <div class="page-header">
      <h1>About This Creator</h1>
      <p>Learn about the technologies and vision behind this D&amp;D 5e character creator</p>
    </div>
    <Card class="about-card">
      <template #title>
        <i class="pi pi-info-circle"></i> Project Overview
      </template>
      <div class="about-content">
        <h3>Modern Tech Stack</h3>
        <p>Built with the latest web technologies:</p>
        <ul>
          <li><strong>Vue 3</strong> - Progressive JavaScript framework</li>
          <li><strong>TypeScript</strong> - Type-safe development</li>
          <li><strong>Vite</strong> - Lightning-fast build tool</li>
          <li><strong>PrimeVue</strong> - Premium Vue UI component library</li>
          <li><strong>D&amp;D 5e API</strong> - Official game data</li>
        </ul>
        <h3>Design Philosophy</h3>
        <p>This creator aims to provide a sleek, modern interface for creating D&amp;D 5e characters. It combines beautiful UI design with comprehensive game mechanics pulled directly from the official API.</p>
        <h3>Features</h3>
        <ul>
          <li>Race and class selection with subclasses</li>
          <li>Alignment and language selection</li>
          <li>Race proficiencies and traits display</li>
          <li>Multiple theme options (Classic, High Contrast)</li>
          <li>Responsive design for all devices</li>
        </ul>
      </div>
    </Card>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Card from 'primevue/card'

export default defineComponent({ name: 'About', components: { Card } })
</script>

<style scoped>
.about-section {
  padding: 2rem 1rem;
  max-width: 900px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  font-size: 2.5rem;
  margin: 0 0 0.5rem 0;
  color: var(--fg);
}

.page-header p {
  font-size: 1.1rem;
  color: var(--neutral);
  margin: 0;
}

.about-card :deep(.p-card-title) {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.25rem;
}

.about-content h3 {
  margin: 1.5rem 0 0.75rem 0;
  color: var(--fg);
  font-size: 1.1rem;
}

.about-content h3:first-child {
  margin-top: 0;
}

.about-content p {
  color: var(--neutral);
  margin: 0 0 0.75rem 0;
}

.about-content ul {
  margin: 0.5rem 0 1rem 0;
  padding-left: 1.5rem;
  color: var(--neutral);
}

.about-content li {
  margin: 0.5rem 0;
}
</style>

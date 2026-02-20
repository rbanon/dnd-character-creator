<template>
  <section class="about-section">
    <div class="page-header">
      <h1>About This Creator</h1>
      <p>Learn about the technologies and vision behind this D&amp;D 5e character creator</p>
    </div>
    <div class="about-card">
      <h2><i class="pi pi-info-circle"></i> Project Overview</h2>
      <div class="about-content">
        <h3>Modern Tech Stack</h3>
        <p>Built with the latest web technologies:</p>
        <ul>
          <li><strong>Vue 3</strong> - Progressive JavaScript framework</li>
          <li><strong>TypeScript</strong> - Type-safe development</li>
          <li><strong>Vite</strong> - Lightning-fast build tool</li>
          <li><strong>D&amp;D 5e API</strong> - Official game data</li>
        </ul>
        <h3>Design Philosophy</h3>
        <p>This creator aims to provide a clean, modern interface for creating D&amp;D 5e characters. It combines simple yet elegant UI design with comprehensive game mechanics pulled directly from the official API.</p>
        <h3>Features</h3>
        <ul>
          <li>Race and class selection with subclasses</li>
          <li>Alignment and language selection</li>
          <li>Race proficiencies and traits display</li>
          <li>Multiple theme options (Classic, High Contrast)</li>
          <li>Responsive design for all devices</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({ name: 'About' })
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

.about-card {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 2rem;
}

.about-card h2 {
  margin: 0 0 1.5rem 0;
  color: var(--fg);
  font-size: 1.25rem;
}

.about-card h2 i {
  margin-right: 0.5rem;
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

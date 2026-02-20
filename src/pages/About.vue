<template>
  <div class="about-page">
    <div class="page-header">
      <h1>About This Creator</h1>
      <p>Learn about the technologies and vision behind this D&D 5e character creator</p>
    </div>

    <div class="about-container">
      <div class="about-card">
        <h2>Project Overview</h2>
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
            <li>Character summary with full wiki data</li>
            <li>Comprehensive rules reference with subsections</li>
            <li>Multiple theme options (Classic, High Contrast)</li>
            <li>Responsive design for all devices</li>
          </ul>
        </div>
      </div>

      <div class="about-card">
        <h2>Technology Stack</h2>
        <div class="tech-grid">
          <div class="tech-item">
            <h4>Frontend</h4>
            <ul>
              <li>Vue 3 with Composition API</li>
              <li>TypeScript 5.2</li>
              <li>Vite 5.0</li>
              <li>vue-router 4.2</li>
            </ul>
          </div>
          <div class="tech-item">
            <h4>Styling</h4>
            <ul>
              <li>CSS 3 with Custom Properties</li>
              <li>Responsive Design</li>
              <li>Theme System</li>
              <li>FontAwesome Icons</li>
            </ul>
          </div>
          <div class="tech-item">
            <h4>API &amp; Data</h4>
            <ul>
              <li>D&amp;D 5e API v2014</li>
              <li>RESTful Architecture</li>
              <li>Real-time Data Fetching</li>
              <li>Error Handling</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({ name: 'About' })
</script>

<style scoped>
.about-page {
  min-height: 100vh;
  background: var(--bg);
  color: var(--fg);
}

.page-header {
  padding: 2rem 1rem;
  text-align: center;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  color: white;
}

.page-header h1 {
  margin: 0 0 0.5rem 0;
  font-size: 2.5rem;
}

.page-header p {
  margin: 0;
  font-size: 1.1rem;
  opacity: 0.9;
}

.about-container {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 2rem;
}

.about-card {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  animation: slideIn 0.3s ease-out;
}

.about-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.about-card h2 {
  margin: 0 0 1.5rem 0;
  color: var(--primary);
  font-size: 1.5rem;
  border-bottom: 2px solid var(--primary);
  padding-bottom: 0.75rem;
}

.about-content h3 {
  margin: 1.5rem 0 0.75rem 0;
  color: var(--fg);
  font-size: 1.1rem;
  font-weight: 600;
}

.about-content h3:first-child {
  margin-top: 0;
}

.about-content p {
  color: var(--neutral);
  margin: 0 0 0.75rem 0;
  line-height: 1.6;
}

.about-content ul {
  margin: 0.5rem 0 1rem 0;
  padding-left: 1.5rem;
  color: var(--neutral);
  list-style-type: disc;
}

.about-content li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}

.tech-item {
  padding: 1rem;
  background: var(--bg-secondary);
  border-radius: 6px;
  border-left: 3px solid var(--primary);
}

.tech-item h4 {
  margin: 0 0 0.75rem 0;
  color: var(--primary);
  font-size: 1rem;
}

.tech-item ul {
  margin: 0;
  padding-left: 1.25rem;
  font-size: 0.9rem;
}

.tech-item li {
  margin: 0.35rem 0;
}

@media (max-width: 1024px) {
  .about-container {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }

  .about-card {
    padding: 1.5rem;
  }

  .tech-grid {
    grid-template-columns: 1fr;
  }
}
</style>

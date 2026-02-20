<template>
  <div class="landing">
    <div class="hero">
      <h1 class="hero-title">Create Your Legend</h1>
      <p class="hero-subtitle">Design your D&amp;D 5e character with precision and style</p>
      <router-link to="/create" class="cta-button">Start Building</router-link>
    </div>

    <div class="featured-section">
      <div class="featured-card">
        <h2><i class="pi pi-sparkles"></i> Featured Character Builder</h2>
        <p>Start your adventure by creating a unique character. Choose your race, class, alignment, and more from the comprehensive D&amp;D 5e database.</p>
      </div>
    </div>

    <div class="quick-links">
      <div class="quick-card">
        <h3><i class="pi pi-book"></i> Rules Reference</h3>
        <p>Explore the complete D&amp;D 5e rules and mechanics to understand your character better.</p>
        <router-link to="/rules">Learn More →</router-link>
      </div>

      <div class="quick-card">
        <h3><i class="pi pi-shield"></i> Combat Tactics</h3>
        <p>Learn about combat mechanics, conditions, damage types, and magical schools.</p>
        <router-link to="/combat">Combat Guide →</router-link>
      </div>

      <div class="quick-card">
        <h3><i class="pi pi-info-circle"></i> About</h3>
        <p>Learn more about this character creator and the technologies behind it.</p>
        <router-link to="/about">Learn More →</router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Landing'
})
</script>

<style scoped>
.landing {
  padding: 2rem 1rem;
  max-width: 1200px;
  margin: 0 auto;
}

.hero {
  text-align: center;
  padding: 4rem 1rem 3rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: 800;
  margin: 0 0 1rem 0;
  color: var(--fg);
  letter-spacing: -1px;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--neutral);
  margin: 0 0 2rem 0;
}

.cta-button {
  display: inline-block;
  padding: 0.75rem 2rem;
  background: var(--primary);
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 600;
  transition: background 0.2s;
}

.cta-button:hover {
  background: var(--secondary);
}

.featured-section {
  margin: 3rem 0;
}

.featured-card {
  max-width: 600px;
  margin: 0 auto;
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 2rem;
}

.featured-card h2 {
  margin: 0 0 1rem 0;
  color: var(--fg);
  font-size: 1.25rem;
}

.featured-card h2 i {
  margin-right: 0.5rem;
}

.featured-card p {
  color: var(--neutral);
  margin: 0;
}

.quick-links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
}

.quick-card {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
}

.quick-card h3 {
  margin: 0 0 0.75rem 0;
  color: var(--fg);
  font-size: 1.1rem;
}

.quick-card h3 i {
  margin-right: 0.5rem;
}

.quick-card p {
  color: var(--neutral);
  margin: 0 0 1rem 0;
  flex-grow: 1;
}

.quick-card a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.quick-card a:hover {
  color: var(--secondary);
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }
}
</style>

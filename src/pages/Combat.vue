<template>
  <section class="combat-section">
    <div class="page-header">
      <h1>Combat Reference</h1>
      <p>Combat mechanics, conditions, and tactical information</p>
    </div>
    <div class="combat-grid">
      <div class="combat-card">
        <h3><i class="pi pi-shield"></i> Conditions</h3>
        <p>Learn about status effects and conditions that affect creatures during combat.</p>
        <div class="info-message">Coming soon</div>
      </div>
      <div class="combat-card">
        <h3><i class="pi pi-bolt"></i> Damage Types</h3>
        <p>Understand the different damage types and their effects in combat.</p>
        <div class="info-message">Coming soon</div>
      </div>
      <div class="combat-card">
        <h3><i class="pi pi-star"></i> Magic Schools</h3>
        <p>Explore the eight schools of magic and their spell effects.</p>
        <div class="info-message">Coming soon</div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({ name: 'Combat' })
</script>

<style scoped>
.combat-section {
  padding: 2rem 1rem;
  max-width: 1200px;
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

.combat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.combat-card {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 1.5rem;
}

.combat-card h3 {
  margin: 0 0 0.75rem 0;
  color: var(--fg);
  font-size: 1.1rem;
}

.combat-card h3 i {
  margin-right: 0.5rem;
}

.combat-card p {
  color: var(--neutral);
  margin: 0 0 1rem 0;
}

.info-message {
  background: var(--neutral-light);
  padding: 0.75rem;
  border-radius: 4px;
  font-size: 0.9rem;
  color: var(--neutral-dark);
  text-align: center;
}
</style>

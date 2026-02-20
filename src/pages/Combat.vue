<template>
  <div class="combat-page">
    <div class="page-header">
      <h1>Combat Reference</h1>
      <p>Combat mechanics, conditions, and tactical information</p>
    </div>

    <div class="combat-container">
      <div class="combat-card">
        <h2>Conditions</h2>
        <p>Learn about status effects and conditions that affect creatures during combat.</p>
        <div class="coming-soon">
          <p>Coming soon</p>
        </div>
      </div>
      <div class="combat-card">
        <h2>Damage Types</h2>
        <p>Understand the different damage types and their effects in combat.</p>
        <div class="coming-soon">
          <p>Coming soon</p>
        </div>
      </div>
      <div class="combat-card">
        <h2>Magic Schools</h2>
        <p>Explore the eight schools of magic and their spell effects.</p>
        <div class="coming-soon">
          <p>Coming soon</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({ name: 'Combat' })
</script>

<style scoped>
.combat-page {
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

.combat-container {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(330px, 1fr));
  gap: 2rem;
}

.combat-card {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  animation: slideIn 0.3s ease-out;
  display: flex;
  flex-direction: column;
}

.combat-card:hover {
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

.combat-card h2 {
  margin: 0 0 1rem 0;
  color: var(--primary);
  font-size: 1.3rem;
  border-bottom: 2px solid var(--primary);
  padding-bottom: 0.75rem;
}

.combat-card p {
  color: var(--neutral);
  margin: 0 0 1.5rem 0;
  line-height: 1.6;
  flex-grow: 1;
}

.coming-soon {
  padding: 1.5rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  border-radius: 6px;
  text-align: center;
  color: white;
}

.coming-soon p {
  margin: 0;
  color: white;
  font-weight: 600;
  font-size: 1rem;
}

@media (max-width: 1024px) {
  .combat-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }

  .combat-container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .combat-card {
    padding: 1.5rem;
  }
}
</style>

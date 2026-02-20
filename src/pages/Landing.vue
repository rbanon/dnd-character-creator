<template>
  <div class="landing">
    <div class="hero">
      <h1 class="hero-title">Create Your Legend</h1>
      <p class="hero-subtitle">Design your D&amp;D 5e character with precision and style</p>
    </div>

    <div class="featured-section">
      <Card class="featured-card">
        <template #title>
          <i class="pi pi-sparkles"></i> Featured Character Builder
        </template>
        <template #content>
          <p>Start your adventure by creating a unique character. Choose your race, class, alignment, and more from the comprehensive D&amp;D 5e database.</p>
          <router-link to="/create" class="router-link">
            <Button label="Start Building" icon="pi pi-play" class="mt-3 w-full" />
          </router-link>
        </template>
      </Card>
    </div>

    <div class="quick-links">
      <Card class="quick-card">
        <template #title>
          <i class="pi pi-book"></i> Rules Reference
        </template>
        <p>Explore the complete D&amp;D 5e rules and mechanics to understand your character better.</p>
        <router-link to="/rules">
          <Button label="View Rules" text icon="pi pi-angle-right" icon-pos="right" />
        </router-link>
      </Card>

      <Card class="quick-card">
        <template #title>
          <i class="pi pi-shield"></i> Combat Tactics
        </template>
        <p>Learn about combat mechanics, conditions, damage types, and magical schools.</p>
        <router-link to="/combat">
          <Button label="Combat Guide" text icon="pi pi-angle-right" icon-pos="right" />
        </router-link>
      </Card>

      <Card class="quick-card">
        <template #title>
          <i class="pi pi-info-circle"></i> About
        </template>
        <p>Learn more about this character creator and the technologies behind it.</p>
        <router-link to="/about">
          <Button label="Learn More" text icon="pi pi-angle-right" icon-pos="right" />
        </router-link>
      </Card>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'

export default defineComponent({
  name: 'Landing',
  components: { Card, Button }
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
  padding: 3rem 1rem 2rem;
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
  margin: 0;
}

.featured-section {
  margin: 3rem 0;
}

.featured-card {
  margin: 0 auto;
  max-width: 600px;
}

.featured-card :deep(.p-card-title) {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.25rem;
}

.quick-links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
}

.quick-card {
  display: flex;
  flex-direction: column;
}

.quick-card :deep(.p-card-content) {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.quick-card p {
  color: var(--neutral);
  flex-grow: 1;
  margin: 0 0 1rem 0;
}

.router-link {
  text-decoration: none;
}

.quick-card :deep(.p-button) {
  justify-content: center;
  margin-top: auto;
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

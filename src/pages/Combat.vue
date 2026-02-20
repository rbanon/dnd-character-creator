<template>
  <section class="combat-section">
    <div class="page-header">
      <h1>Combat Reference</h1>
      <p>Combat mechanics, conditions, and tactical information</p>
    </div>
    <div class="combat-grid">
      <Card class="combat-card">
        <template #title>
          <i class="pi pi-shield"></i> Conditions
        </template>
        <p>Learn about status effects and conditions that affect creatures during combat.</p>
        <Message severity="info" text="Conditions reference coming soon." />
      </Card>
      <Card class="combat-card">
        <template #title>
          <i class="pi pi-bolt"></i> Damage Types
        </template>
        <p>Understand the different damage types and their effects in combat.</p>
        <Message severity="info" text="Damage types reference coming soon." />
      </Card>
      <Card class="combat-card">
        <template #title>
          <i class="pi pi-star"></i> Magic Schools
        </template>
        <p>Explore the eight schools of magic and their spell effects.</p>
        <Message severity="info" text="Magic schools reference coming soon." />
      </Card>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Card from 'primevue/card'
import Message from 'primevue/message'

export default defineComponent({ name: 'Combat', components: { Card, Message } })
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

.combat-card :deep(.p-card-title) {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.1rem;
}

.combat-card p {
  color: var(--neutral);
  margin: 0 0 1rem 0;
}
</style>

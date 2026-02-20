<template>
  <section class="rules-section">
    <div class="page-header">
      <h1>D&amp;D 5e Rules Reference</h1>
      <p>Browse the official D&amp;D 5e rules and mechanics</p>
    </div>
    <Card class="rules-card">
      <template #title>
        <i class="pi pi-book"></i> Rules Content
      </template>
      <p>Rules reference content coming soon. This will include detailed information about conditions, damage types, magic schools, and more.</p>
      <Message severity="info" text="Check back soon for comprehensive rules browsing and search features." />
    </Card>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Card from 'primevue/card'
import Message from 'primevue/message'

export default defineComponent({ name: 'Rules', components: { Card, Message } })
</script>

<style scoped>
.rules-section {
  padding: 2rem 1rem;
  max-width: 1000px;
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

.rules-card :deep(.p-card-title) {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.25rem;
}
</style>

<template>
  <section class="rules-section">
    <div class="page-header">
      <h1>D&amp;D 5e Rules Reference</h1>
      <p>Browse the official D&amp;D 5e rules and mechanics</p>
    </div>
    <div class="content-card">
      <h2><i class="pi pi-book"></i> Rules Content</h2>
      <p>Rules reference content coming soon. This will include detailed information about conditions, damage types, magic schools, and more.</p>
      <div class="info-message">
        <strong>ℹ️ Coming Soon</strong><br>Check back soon for comprehensive rules browsing and search features.
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({ name: 'Rules' })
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

.content-card {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 2rem;
}

.content-card h2 {
  margin: 0 0 1rem 0;
  color: var(--fg);
  font-size: 1.25rem;
}

.content-card h2 i {
  margin-right: 0.5rem;
}

.content-card p {
  color: var(--neutral);
  margin: 0 0 1.5rem 0;
}

.info-message {
  background: var(--neutral-light);
  border-left: 4px solid var(--primary);
  padding: 1rem;
  border-radius: 4px;
  color: var(--neutral-dark);
}
</style>

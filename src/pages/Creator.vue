<template>
  <section class="creator-section">
    <div class="page-header">
      <h1>Character Creator</h1>
      <p>Design your D&amp;D 5e character from the ground up</p>
    </div>
    <CharacterForm />
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import CharacterForm from '@/components/CharacterForm.vue'

export default defineComponent({ components: { CharacterForm } })
</script>

<style scoped>
.creator-section {
  padding: 2rem 1rem;
}

.page-header {
  text-align: center;
  margin-bottom: 2rem;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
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
</style>

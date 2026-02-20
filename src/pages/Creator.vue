<template>
  <section class="creator-page">
    <div class="page-header">
      <h1>Character Creator</h1>
      <p>Design your D&D 5e character from the ground up</p>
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
.creator-page {
  min-height: 100vh;
  background: var(--bg);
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
</style>

<template>
  <section>
    <h2>Character Creator</h2>
    <CharacterForm />
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import CharacterForm from '@/components/CharacterForm.vue'

export default defineComponent({ components: { CharacterForm } })
</script>

<style scoped>
h2 { margin-bottom: 1rem }
</style>

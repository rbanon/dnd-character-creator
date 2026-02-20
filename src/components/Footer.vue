<template>
  <footer class="site-footer">
    <small>© D&D Character Creator — data from dnd5eapi.co</small>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({ name: 'Footer' })
</script>

<style scoped>
.site-footer { text-align:center; padding:1rem; color:var(--neutral) }
</style>

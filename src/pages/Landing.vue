<template>
  <section class="landing">
    <h1>Character Creator</h1>
    <p class="lead">Sleek D&amp;D 5e character creator — featured builder below.</p>
    <div class="featured">
      <router-link to="/create" class="cta">Start Building</router-link>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({ name: 'Landing' })
</script>

<style scoped>
.landing { text-align: center; padding: 3rem 1rem; }
.lead { color: var(--neutral) }
.cta { display:inline-block; padding: 0.6rem 1rem; background:var(--primary); color:var(--neutral-light); border-radius:8px; text-decoration:none }
.cta:hover { background:var(--secondary); color:var(--neutral-light); }
</style>

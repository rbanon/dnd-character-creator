<template>
  <header class="site-header">
    <div class="logo"><router-link to="/">D&amp;D Creator</router-link></div>
    <nav>
      <router-link to="/create">Create</router-link>
      <router-link to="/rules">Rules</router-link>
      <router-link to="/combat">Combat</router-link>
      <router-link to="/about">About</router-link>
    </nav>
    <div class="header-right">
      <ThemeToggle />
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ThemeToggle from './ThemeToggle.vue'

export default defineComponent({ name: 'Header', components: { ThemeToggle } })
</script>

<style scoped>
.site-header { display:flex; justify-content:space-between; align-items:center; padding:1rem; background:var(--bg); color:var(--fg) }
.site-header a { color: var(--primary); margin-left:1rem; text-decoration:none }
.site-header a:hover { color: var(--secondary); }
.logo a { font-weight:700; color:var(--fg) }
.header-right { display:flex; align-items:center; gap:0.5rem }
</style>

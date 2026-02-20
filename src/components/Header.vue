<template>
  <header class="site-header">
    <div class="logo">
      <router-link to="/">
        <FontAwesomeIcon :icon="faDiceD20" /> D&amp;D Creator
      </router-link>
    </div>
    <nav>
      <router-link to="/create">Create</router-link>
      <router-link to="/wiki">Wiki</router-link>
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
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faDiceD20 } from '@fortawesome/free-solid-svg-icons'
import ThemeToggle from './ThemeToggle.vue'

export default defineComponent({
  name: 'Header',
  components: { FontAwesomeIcon, ThemeToggle },
  setup() {
    return { faDiceD20 }
  }
})
</script>

<style scoped>
.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: var(--bg);
  color: var(--fg);
  border-bottom: 1px solid var(--neutral);
}

.logo a {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--fg);
  text-decoration: none;
  font-weight: 700;
  font-size: 1.25rem;
}

.logo a:hover {
  color: var(--primary);
}

nav {
  display: flex;
  gap: 2rem;
}

nav a {
  color: var(--fg);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

nav a:hover {
  color: var(--primary);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
</style>

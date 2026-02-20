<template>
  <div class="app">
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

export default defineComponent({
  components: { Header, Footer }
})
</script>

<style scoped>
main { padding: 1rem; max-width: 960px; margin: 0 auto; }
</style>

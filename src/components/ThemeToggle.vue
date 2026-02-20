<template>
  <div class="theme-toggle" role="toolbar" aria-label="Theme">
    <button
      v-for="t in themes"
      :key="t.value"
      :class="['btn', { active: currentTheme === t.value }]"
      @click="setTheme(t.value)">
      {{ t.label }}
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'

export default defineComponent({
  name: 'ThemeToggle',
  setup() {
      const themes = [
        { value: 'classic', label: 'Classic', icon: 'moon' },
        { value: 'contrast', label: 'High Contrast', icon: 'sun' }
      ]
      const currentTheme = ref('classic')

    function applyTheme(theme: string) {
      const root = document.documentElement
      root.classList.remove('classic', 'contrast')
      if (theme === 'classic') root.classList.add('classic')
      if (theme === 'contrast') root.classList.add('contrast')
      try { localStorage.setItem('theme', theme) } catch (e) {}
      currentTheme.value = theme
    }

    function setTheme(theme: string) {
      applyTheme(theme)
    }

    onMounted(() => {
      try {
        const saved = localStorage.getItem('theme')
        if (saved) { applyTheme(saved); return }
      } catch (e) {}
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      applyTheme(prefersDark ? 'classic' : 'classic')
    })

    function iconSvg(name: string) {
      if (name === 'moon') return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill="currentColor"/></svg>'
      if (name === 'sun') return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.76 4.84l-1.8-1.79L3.17 4.84l1.79 1.8 1.8-1.8zM1 13h3v-2H1v2zm10-9h2V1h-2v3zm7.04 2.05l1.79-1.8-1.79-1.79-1.8 1.8 1.8 1.79zM17 13h3v-2h-3v2zM12 7a5 5 0 100 10 5 5 0 000-10zm4.24 10.16l1.8 1.79 1.79-1.79-1.8-1.8-1.79 1.8zM12 23h2v-3h-2v3zM4.93 19.07l1.79 1.8 1.8-1.8-1.8-1.79-1.79 1.79z" fill="currentColor"/></svg>'
      return ''
    }

    return { themes, currentTheme, setTheme, iconSvg }
  }
})
</script>

<style scoped>
.theme-toggle { display:flex; gap:0.5rem; align-items:center }
.btn { background:transparent; border:1px solid var(--neutral); color:var(--fg); padding:0.25rem 0.5rem; border-radius:6px; cursor:pointer; display:flex; align-items:center; gap:0.5rem }
.btn.active { background:var(--primary); color:var(--neutral-light); border-color:var(--primary) }
</style>

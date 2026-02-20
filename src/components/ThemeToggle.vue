<template>
  <button
    class="theme-toggle"
    :title="`Toggle to ${nextTheme.label}`"
    aria-label="Toggle theme"
    @click="toggleTheme"
  >
    <FontAwesomeIcon :icon="faCircleHalfStroke" />
  </button>
</template>

<script lang="ts">
import { defineComponent, ref, computed, onMounted } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCircleHalfStroke } from '@fortawesome/free-solid-svg-icons'

export default defineComponent({
  name: 'ThemeToggle',
  components: { FontAwesomeIcon },
  setup() {
    const currentTheme = ref('classic')
    const themes = ['classic', 'contrast']

    const nextTheme = computed(() => {
      const idx = themes.indexOf(currentTheme.value)
      const next = themes[(idx + 1) % themes.length]
      return { value: next, label: next === 'classic' ? 'Classic' : 'High Contrast' }
    })

    function applyTheme(theme: string) {
      const root = document.documentElement
      root.classList.remove('classic', 'contrast')
      if (theme === 'classic') root.classList.add('classic')
      if (theme === 'contrast') root.classList.add('contrast')
      try { localStorage.setItem('theme', theme) } catch (e) {}
      currentTheme.value = theme
    }

    function toggleTheme() {
      applyTheme(nextTheme.value.value)
    }

    onMounted(() => {
      try {
        const saved = localStorage.getItem('theme')
        if (saved) { applyTheme(saved); return }
      } catch (e) {}
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      applyTheme(prefersDark ? 'classic' : 'classic')
    })

    return { currentTheme, nextTheme, toggleTheme, faCircleHalfStroke }
  }
})
</script>

<style scoped>
.theme-toggle {
  background: transparent;
  border: 1px solid var(--neutral);
  color: var(--fg);
  padding: 0.4rem 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.2s;
}

.theme-toggle:hover {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}
</style>

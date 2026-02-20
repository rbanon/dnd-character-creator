<template>
  <Button
    :icon="['fas', 'circle-half-stroke']"
    @click="toggleTheme"
    :title="`Toggle to ${nextTheme.label}`"
    class="theme-toggle"
    text
    rounded
  />
</template>

<script lang="ts">
import { defineComponent, ref, computed, onMounted } from 'vue'
import Button from 'primevue/button'
import { faCircleHalfStroke } from '@fortawesome/free-solid-svg-icons'

export default defineComponent({
  name: 'ThemeToggle',
  components: { Button },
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
.theme-toggle :deep(.p-button) {
  color: var(--fg) !important;
  border: none !important;
}
.theme-toggle :deep(.p-button:hover) {
  background: var(--primary) !important;
  color: white !important;
}
</style>

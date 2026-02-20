<template>
  <Menubar :model="items" class="site-header">
    <template #start>
      <router-link to="/" class="logo"><FontAwesomeIcon :icon="faDiceD20" /> D&amp;D Creator</router-link>
    </template>
    <template #end>
      <ThemeToggle />
    </template>
  </Menubar>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Menubar from 'primevue/menubar'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faDiceD20 } from '@fortawesome/free-solid-svg-icons'
import ThemeToggle from './ThemeToggle.vue'

export default defineComponent({
  name: 'Header',
  components: { Menubar, FontAwesomeIcon, ThemeToggle },
  setup() {
    const items = [
      { label: 'Create', icon: 'pi pi-fw pi-plus', to: '/create' },
      { label: 'Rules', icon: 'pi pi-fw pi-book', to: '/rules' },
      { label: 'Combat', icon: 'pi pi-fw pi-shield', to: '/combat' },
      { label: 'About', icon: 'pi pi-fw pi-info-circle', to: '/about' }
    ]
    return { items, faDiceD20 }
  }
})
</script>

<style scoped>
.site-header :deep(.p-menubar) {
  background: var(--bg);
  border: none;
  padding: 0.5rem 1rem;
}
.site-header :deep(.p-menubar .p-menubar-root-list > .p-menuitem > .p-menuitem-content) {
  padding: 0.5rem 1rem;
}
.site-header :deep(.p-menubar .p-menuitem-link) {
  color: var(--fg) !important;
}
.site-header :deep(.p-menubar .p-menuitem-link:hover) {
  background: var(--primary) !important;
  color: white !important;
}
.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--fg);
  text-decoration: none;
  font-weight: 700;
  font-size: 1.25rem;
}
.logo:hover {
  color: var(--primary);
}
</style>

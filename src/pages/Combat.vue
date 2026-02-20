<template>
  <div class="combat-page">
    <div class="page-header">
      <h1>Combat Reference</h1>
      <p>Combat mechanics, conditions, and tactical information</p>
    </div>

    <div class="combat-container">
      <!-- Main Category Tabs -->
      <div class="tabs">
        <button
          v-for="category in categories"
          :key="category"
          :class="['tab', { active: activeCategory === category }]"
          @click="selectCategory(category)"
        >
          {{ categoryNames[category] }}
        </button>
      </div>

      <!-- Item Tabs -->
      <div v-if="currentItems.length" class="subtabs">
        <button
          v-for="item in currentItems"
          :key="item.index"
          :class="['subtab', { active: activeItem === item.index }]"
          @click="loadItemDetails(item.index)"
        >
          {{ item.name }}
        </button>
      </div>

      <!-- Content -->
      <div v-if="itemContent" class="combat-content">
        <h2>{{ itemContent.name }}</h2>
        <div v-if="Array.isArray(itemContent.desc)" class="markdown-content">
          <p v-for="(d, idx) in itemContent.desc" :key="idx" class="desc-item">{{ d }}</p>
        </div>
        <div v-else-if="itemContent.desc" class="markdown-content">
          <p>{{ itemContent.desc }}</p>
        </div>
      </div>

      <div v-else-if="activeCategory && !itemContent" class="loading">
        <p>Loading combat information...</p>
      </div>

      <div v-else class="empty-state">
        <p>Select a category to view combat reference information</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import api from '@/api/api'

export default defineComponent({
  name: 'Combat',
  setup() {
    const categories = ['conditions', 'damage-types', 'magic-schools']
    const categoryNames: Record<string, string> = {
      'conditions': 'Conditions',
      'damage-types': 'Damage Types',
      'magic-schools': 'Magic Schools'
    }
    const activeCategory = ref('')
    const activeItem = ref('')
    const itemContent = ref<any>(null)
    const currentItems = ref<any[]>([])

    onMounted(async () => {
      if (categories.length > 0) {
        selectCategory(categories[0])
      }
    })

    async function selectCategory(category: string) {
      activeCategory.value = category
      activeItem.value = ''
      itemContent.value = null
      currentItems.value = []

      try {
        let result: any
        if (category === 'conditions') {
          result = await api.getConditions()
        } else if (category === 'damage-types') {
          result = await api.getDamageTypes()
        } else if (category === 'magic-schools') {
          result = await api.getMagicSchools()
        }
        
        currentItems.value = result.results || []
        
        // Load first item by default
        if (currentItems.value.length > 0) {
          loadItemDetails(currentItems.value[0].index)
        }
      } catch (e) {
        console.error(`Failed to load ${category}`, e)
        currentItems.value = []
      }
    }

    async function loadItemDetails(index: string) {
      activeItem.value = index
      itemContent.value = null

      try {
        let content: any
        if (activeCategory.value === 'conditions') {
          content = await api.getCondition(index)
        } else if (activeCategory.value === 'damage-types') {
          content = await api.getDamageType(index)
        } else if (activeCategory.value === 'magic-schools') {
          content = await api.getMagicSchool(index)
        }
        
        itemContent.value = content
      } catch (e) {
        console.error(`Failed to load ${activeCategory.value} detail`, e)
        itemContent.value = null
      }
    }

    return {
      categories,
      categoryNames,
      activeCategory,
      activeItem,
      itemContent,
      currentItems,
      selectCategory,
      loadItemDetails
    }
  }
})
</script>

<style scoped>
.combat-page {
  min-height: 100vh;
  background: var(--bg);
  color: var(--fg);
}

.page-header {
  padding: 2rem 1rem;
  text-align: center;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  color: white;
}

.page-header h1 {
  margin: 0 0 0.5rem 0;
  font-size: 2.5rem;
}

.page-header p {
  margin: 0;
  font-size: 1.1rem;
  opacity: 0.9;
}

.combat-container {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid var(--neutral);
  padding-bottom: 0;
}

.tab {
  padding: 1rem 1.5rem;
  background: none;
  border: none;
  color: var(--neutral);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  white-space: nowrap;
}

.tab:hover {
  color: var(--fg);
}

.tab.active {
  color: var(--primary);
}

.tab.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--primary);
}

.subtabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
  border-bottom: 1px solid var(--neutral);
  padding: 0 0 1rem 0;
  max-height: 200px;
  overflow-y: auto;
}

.subtab {
  padding: 0.75rem 1.25rem;
  background: none;
  border: none;
  color: var(--neutral);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  white-space: nowrap;
  border-radius: 4px 4px 0 0;
}

.subtab:hover {
  background: var(--neutral-light);
  color: var(--fg);
}

.subtab.active {
  background: var(--primary);
  color: white;
}

.combat-content {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 2rem;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.combat-content h2 {
  margin: 0 0 1.5rem 0;
  color: var(--primary);
  font-size: 2rem;
  border-bottom: 2px solid var(--primary);
  padding-bottom: 0.75rem;
}

.markdown-content {
  color: var(--neutral);
  line-height: 1.8;
}

.desc-item {
  margin: 0.75rem 0;
  color: var(--neutral);
  font-size: 0.95rem;
  line-height: 1.6;
}

.desc-item:first-child {
  margin-top: 0;
}

.loading,
.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  color: var(--neutral);
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }

  .tabs {
    gap: 0.25rem;
  }

  .tab {
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
  }

  .subtabs {
    gap: 0.25rem;
    max-height: 150px;
  }

  .subtab {
    padding: 0.5rem 0.75rem;
    font-size: 0.85rem;
  }

  .combat-content {
    padding: 1.5rem;
  }
}
</style>

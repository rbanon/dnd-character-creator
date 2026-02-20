<template>
  <div class="combat-page">
    <div class="page-header">
      <h1>Combat Reference</h1>
      <p>Combat mechanics, conditions, and tactical information</p>
    </div>

    <div class="combat-container">
      <!-- Category Tabs -->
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

      <!-- Content Grid -->
      <div v-if="currentItems.length" class="items-grid">
        <div
          v-for="item in currentItems"
          :key="item.index"
          class="item-card"
        >
          <h3>{{ item.name }}</h3>
          <div v-if="itemsData[item.index]" class="item-details">
            <div v-if="Array.isArray(itemsData[item.index].desc)" class="desc-list">
              <p v-for="(d, idx) in itemsData[item.index].desc" :key="idx" class="desc-item">{{ d }}</p>
            </div>
            <div v-else-if="itemsData[item.index].desc" class="desc-list">
              <p>{{ itemsData[item.index].desc }}</p>
            </div>
          </div>
          <div v-else class="loading-small">
            <p>Loading...</p>
          </div>
        </div>
      </div>

      <div v-else-if="activeCategory && !loadingComplete" class="loading">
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
    const currentItems = ref<any[]>([])
    const itemsData = ref<Record<string, any>>({})
    const loadingComplete = ref(false)

    onMounted(async () => {
      if (categories.length > 0) {
        selectCategory(categories[0])
      }
    })

    async function selectCategory(category: string) {
      activeCategory.value = category
      currentItems.value = []
      itemsData.value = {}
      loadingComplete.value = false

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
        
        // Load all item details in parallel
        if (currentItems.value.length > 0) {
          const promises = currentItems.value.map(item => loadItemDetail(item.index))
          await Promise.all(promises)
        }
        loadingComplete.value = true
      } catch (e) {
        console.error(`Failed to load ${category}`, e)
        currentItems.value = []
        loadingComplete.value = true
      }
    }

    async function loadItemDetail(index: string) {
      try {
        let content: any
        if (activeCategory.value === 'conditions') {
          content = await api.getCondition(index)
        } else if (activeCategory.value === 'damage-types') {
          content = await api.getDamageType(index)
        } else if (activeCategory.value === 'magic-schools') {
          content = await api.getMagicSchool(index)
        }
        
        if (content) {
          itemsData.value[index] = content
        }
      } catch (e) {
        console.error(`Failed to load detail for ${index}`, e)
      }
    }

    return {
      categories,
      categoryNames,
      activeCategory,
      currentItems,
      itemsData,
      loadingComplete,
      selectCategory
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
  margin-bottom: 2rem;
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

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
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

.item-card {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.item-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.item-card h3 {
  margin: 0 0 1rem 0;
  color: var(--primary);
  font-size: 1.2rem;
  border-bottom: 2px solid var(--primary);
  padding-bottom: 0.75rem;
}

.item-details {
  color: var(--neutral);
}

.desc-list {
  margin: 0;
}

.desc-item {
  margin: 0.5rem 0;
  color: var(--neutral);
  font-size: 0.9rem;
  line-height: 1.6;
}

.desc-item:first-child {
  margin-top: 0;
}

.loading-small {
  text-align: center;
  padding: 1rem;
  color: var(--neutral);
  font-size: 0.9rem;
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

  .items-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .item-card {
    padding: 1rem;
  }
}
</style>

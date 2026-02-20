<template>
  <div class="rules-page">
    <div class="page-header">
      <h1>D&D 5e Rules Reference</h1>
      <p>Explore comprehensive rules and mechanics</p>
    </div>

    <div class="rules-container">
      <div class="tabs">
        <button
          v-for="rule in rules"
          :key="rule.index"
          :class="['tab', { active: activeRule === rule.index }]"
          @click="selectRule(rule.index)"
        >
          {{ rule.name }}
        </button>
      </div>

      <!-- Subsections (if applicable) -->
      <div v-if="currentRule?.subsections && currentRule.subsections.length" class="subtabs">
        <button
          v-for="subsection in currentRule.subsections"
          :key="subsection.index"
          :class="['subtab', { active: activeSubsection === subsection.index }]"
          @click="loadRuleSection(subsection.index)"
        >
          {{ subsection.name }}
        </button>
      </div>

      <!-- Content -->
      <div v-if="ruleContent" class="rule-content">
        <h2>{{ ruleContent.name }}</h2>
        <div class="markdown-content" v-html="formattedDescription"></div>
      </div>

      <div v-else-if="activeRule || activeSubsection" class="loading">
        <p>Loading rule content...</p>
      </div>

      <div v-else class="empty-state">
        <p>Select a rule category to view detailed content</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, computed } from 'vue'
import api from '@/api/api'

export default defineComponent({
  name: 'Rules',
  setup() {
    const rules = ref<any[]>([])
    const activeRule = ref('')
    const activeSubsection = ref('')
    const currentRule = ref<any>(null)
    const ruleContent = ref<any>(null)

    function formatMarkdown(text: string): string {
      if (!text) return ''
      
      let html = text
        .split('\n')
        .map((line) => {
          // Headers
          if (line.startsWith('#### ')) {
            return `<h4>${line.replace(/^#### /, '')}</h4>`
          }
          if (line.startsWith('### ')) {
            return `<h3>${line.replace(/^### /, '')}</h3>`
          }
          if (line.startsWith('## ')) {
            return `<h2>${line.replace(/^## /, '')}</h2>`
          }
          if (line.startsWith('# ')) {
            return `<h1>${line.replace(/^# /, '')}</h1>`
          }
          // Bold
          line = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          // Italics
          line = line.replace(/\*(.+?)\*/g, '<em>$1</em>')
          // Code
          line = line.replace(/`(.+?)`/g, '<code>$1</code>')
          // List items
          if (line.startsWith('- ')) {
            return `<li>${line.replace(/^- /, '')}</li>`
          }
          if (line.trim() === '') {
            return '<br/>'
          }
          if (!line.includes('<')) {
            return `<p>${line}</p>`
          }
          return line
        })
        .join('')

      // Wrap list items in ul
      html = html.replace(/(<li>.+?<\/li>)+/g, '<ul>$&</ul>')
      // Clean up multiple br tags
      html = html.replace(/<br\/>\s*<br\/>/g, '<br/>')

      return html
    }

    const formattedDescription = computed(() => {
      if (!ruleContent.value?.desc) return ''
      return formatMarkdown(ruleContent.value.desc)
    })

    onMounted(async () => {
      try {
        const res = await api.getRules()
        rules.value = res.results || []
        if (rules.value.length > 0) {
          selectRule(rules.value[0].index)
        }
      } catch (e) {
        console.error('Failed to load rules', e)
      }
    })

    async function selectRule(index: string) {
      activeRule.value = index
      activeSubsection.value = ''
      ruleContent.value = null
      try {
        const rule = await api.getRule(index)
        currentRule.value = rule
        
        // If rule has subsections, load the first one
        if (rule.subsections && rule.subsections.length > 0) {
          loadRuleSection(rule.subsections[0].index)
        } else {
          // Otherwise display the rule itself
          ruleContent.value = rule
        }
      } catch (e) {
        console.error('Failed to load rule', e)
        currentRule.value = null
        ruleContent.value = null
      }
    }

    async function loadRuleSection(index: string) {
      activeSubsection.value = index
      ruleContent.value = null
      try {
        const content = await api.getRuleSection(index)
        ruleContent.value = content
      } catch (e) {
        console.error('Failed to load rule section', e)
        ruleContent.value = null
      }
    }

    return {
      rules,
      activeRule,
      activeSubsection,
      currentRule,
      ruleContent,
      selectRule,
      loadRuleSection,
      formattedDescription
    }
  }
})
</script>

<style scoped>
.rules-page {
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

.rules-container {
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

.rule-content {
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

.rule-content h2 {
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

.markdown-content h1 {
  margin: 2rem 0 1rem 0;
  color: var(--fg);
  font-size: 1.8rem;
}

.markdown-content h2 {
  margin: 1.5rem 0 0.75rem 0;
  color: var(--fg);
  font-size: 1.5rem;
}

.markdown-content h3 {
  margin: 1.25rem 0 0.5rem 0;
  color: var(--fg);
  font-size: 1.25rem;
}

.markdown-content h4 {
  margin: 1rem 0 0.5rem 0;
  color: var(--fg);
  font-size: 1.1rem;
  font-weight: 600;
}

.markdown-content p {
  margin: 0.75rem 0;
}

.markdown-content strong {
  color: var(--fg);
  font-weight: 600;
}

.markdown-content ul {
  margin: 1rem 0;
  padding-left: 2rem;
}

.markdown-content li {
  margin: 0.5rem 0;
}

.markdown-content code {
  background: var(--neutral-light);
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
}

.markdown-content table {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
}

.markdown-content table td {
  border: 1px solid var(--neutral);
  padding: 0.5rem;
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
  }

  .subtab {
    padding: 0.5rem 0.75rem;
    font-size: 0.85rem;
  }

  .rule-content {
    padding: 1.5rem;
  }

  .markdown-content h1 {
    font-size: 1.5rem;
  }

  .markdown-content h2 {
    font-size: 1.25rem;
  }
}
</style>

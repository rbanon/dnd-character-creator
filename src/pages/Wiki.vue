<template>
  <div class="wiki-page">
    <div class="page-header">
      <h1>D&D 5e Wiki</h1>
      <p>Explore comprehensive information about Races and Classes</p>
    </div>

    <div class="wiki-container">
      <div class="tabs">
        <button
          :class="['tab', { active: activeTab === 'races' }]"
          @click="activeTab = 'races'"
        >
          Races
        </button>
        <button
          :class="['tab', { active: activeTab === 'classes' }]"
          @click="activeTab = 'classes'"
        >
          Classes
        </button>
      </div>

      <!-- Races Tab -->
      <div v-if="activeTab === 'races'" class="tab-content">
        <div class="selector">
          <select v-model="selectedRace" @change="loadRaceDetails">
            <option value="">Select a Race...</option>
            <option v-for="r in races" :key="r.index" :value="r.index">{{ r.name }}</option>
          </select>
        </div>

        <div v-if="raceDetails" class="details-grid">
          <div class="main-content">
            <div class="detail-card">
              <h2>{{ raceDetails.name }}</h2>
              <div class="stats-grid">
                <div class="stat">
                  <strong>Speed:</strong>
                  <span>{{ raceDetails.speed }} ft.</span>
                </div>
                <div class="stat">
                  <strong>Size:</strong>
                  <span>{{ raceDetails.size }}</span>
                </div>
              </div>
            </div>

            <div v-if="raceDetails.size_description" class="detail-card">
              <h3>Size</h3>
              <p>{{ raceDetails.size_description }}</p>
            </div>

            <div v-if="raceDetails.alignment" class="detail-card">
              <h3>Alignment</h3>
              <p>{{ raceDetails.alignment }}</p>
            </div>

            <div v-if="raceDetails.age" class="detail-card">
              <h3>Age</h3>
              <p>{{ raceDetails.age }}</p>
            </div>

            <div v-if="raceDetails.language_desc" class="detail-card">
              <h3>Languages</h3>
              <p>{{ raceDetails.language_desc }}</p>
            </div>
          </div>

          <div class="side-content">
            <div v-if="raceDetails.ability_bonuses && raceDetails.ability_bonuses.length" class="detail-card">
              <h3>Ability Bonuses</h3>
              <ul class="list">
                <li v-for="bonus in raceDetails.ability_bonuses" :key="bonus.ability_score.index">
                  <strong>{{ bonus.ability_score.name }}:</strong> +{{ bonus.bonus }}
                </li>
              </ul>
            </div>

            <div v-if="raceDetails.languages && raceDetails.languages.length" class="detail-card">
              <h3>Known Languages</h3>
              <ul class="list">
                <li v-for="lang in raceDetails.languages" :key="lang.index">{{ lang.name }}</li>
              </ul>
            </div>

            <div v-if="raceDetails.traits && raceDetails.traits.length" class="detail-card">
              <h3>Traits</h3>
              <ul class="list">
                <li v-for="trait in raceDetails.traits" :key="trait.index">{{ trait.name }}</li>
              </ul>
            </div>

            <div v-if="raceProficiencies.length" class="detail-card">
              <h3>Proficiencies</h3>
              <ul class="list">
                <li v-for="prof in raceProficiencies" :key="prof.index">{{ prof.name }}</li>
              </ul>
            </div>
          </div>
        </div>

        <div v-else-if="selectedRace" class="loading">
          <p>Loading race details...</p>
        </div>
      </div>

      <!-- Classes Tab -->
      <div v-if="activeTab === 'classes'" class="tab-content">
        <div class="selector">
          <select v-model="selectedClass" @change="loadClassDetails">
            <option value="">Select a Class...</option>
            <option v-for="c in classes" :key="c.index" :value="c.index">{{ c.name }}</option>
          </select>
        </div>

        <div v-if="classDetails" class="details-grid">
          <div class="main-content">
            <div class="detail-card">
              <h2>{{ classDetails.name }}</h2>
              <div class="stats-grid">
                <div class="stat">
                  <strong>Hit Die:</strong>
                  <span>d{{ classDetails.hit_die }}</span>
                </div>
              </div>
            </div>

            <div v-if="classSpellcasting" class="detail-card">
              <h3>Spellcasting</h3>
              <p><strong>Spellcasting Ability:</strong> {{ classSpellcasting.spellcasting_ability.name }}</p>
              <div v-if="classSpellcasting.info" class="spell-info">
                <div v-for="(info, idx) in classSpellcasting.info" :key="idx" class="spell-section">
                  <h4>{{ info.name }}</h4>
                  <p v-for="(desc, descIdx) in info.desc" :key="descIdx" class="desc">{{ desc }}</p>
                </div>
              </div>
            </div>

            <div v-if="classDetails.proficiency_choices && classDetails.proficiency_choices.length" class="detail-card">
              <h3>Proficiency Choices</h3>
              <div v-for="(choice, idx) in classDetails.proficiency_choices" :key="idx" class="choice-item">
                <p><strong>{{ choice.desc }}</strong></p>
              </div>
            </div>
          </div>

          <div class="side-content">
            <div v-if="classProficiencies.length" class="detail-card">
              <h3>Proficiencies</h3>
              <ul class="list">
                <li v-for="prof in classProficiencies" :key="prof.index">{{ prof.name }}</li>
              </ul>
            </div>

            <div v-if="classDetails.saving_throws && classDetails.saving_throws.length" class="detail-card">
              <h3>Saving Throws</h3>
              <ul class="list">
                <li v-for="save in classDetails.saving_throws" :key="save.index">{{ save.name }}</li>
              </ul>
            </div>

            <div v-if="classFeatures.length" class="detail-card">
              <h3>Features</h3>
              <ul class="list">
                <li v-for="feature in classFeatures.slice(0, 10)" :key="feature.index">{{ feature.name }}</li>
              </ul>
              <p v-if="classFeatures.length > 10" class="more-items">+{{ classFeatures.length - 10 }} more features</p>
            </div>

            <div v-if="classSubclasses.length" class="detail-card">
              <h3>Subclasses</h3>
              <ul class="list">
                <li v-for="subclass in classSubclasses" :key="subclass.index">{{ subclass.name }}</li>
              </ul>
            </div>
          </div>
        </div>

        <div v-else-if="selectedClass" class="loading">
          <p>Loading class details...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import api from '@/api/api'

export default defineComponent({
  name: 'Wiki',
  setup() {
    const activeTab = ref<'races' | 'classes'>('races')
    const races = ref<any[]>([])
    const classes = ref<any[]>([])
    const selectedRace = ref('')
    const selectedClass = ref('')
    const raceDetails = ref<any>(null)
    const classDetails = ref<any>(null)
    const raceProficiencies = ref<any[]>([])
    const classProficiencies = ref<any[]>([])
    const classSpellcasting = ref<any>(null)
    const classFeatures = ref<any[]>([])
    const classSubclasses = ref<any[]>([])

    onMounted(async () => {
      try {
        const [rRes, cRes] = await Promise.all([api.getRaces(), api.getClasses()])
        races.value = rRes.results || []
        classes.value = cRes.results || []
      } catch (e) {
        console.error('Failed to load wiki data', e)
      }
    })

    async function loadRaceDetails() {
      if (!selectedRace.value) {
        raceDetails.value = null
        raceProficiencies.value = []
        return
      }

      try {
        const [details, profs] = await Promise.all([
          api.getRaceDetails(selectedRace.value),
          api.getRaceProficiencies(selectedRace.value)
        ])
        raceDetails.value = details
        raceProficiencies.value = profs.results || []
      } catch (e) {
        console.error('Failed to load race details', e)
        raceDetails.value = null
        raceProficiencies.value = []
      }
    }

    async function loadClassDetails() {
      if (!selectedClass.value) {
        classDetails.value = null
        classProficiencies.value = []
        classSpellcasting.value = null
        classFeatures.value = []
        classSubclasses.value = []
        return
      }

      try {
        const [details, profs, spellcast, features, subclasses] = await Promise.all([
          api.getClassDetails(selectedClass.value),
          api.getClassProficiencies(selectedClass.value),
          api.getSpellcasting(selectedClass.value),
          api.getClassFeatures(selectedClass.value),
          api.getClassSubclasses(selectedClass.value)
        ])
        classDetails.value = details
        classProficiencies.value = profs.results || []
        classSpellcasting.value = spellcast
        classFeatures.value = features.results || []
        classSubclasses.value = subclasses.results || []
      } catch (e) {
        console.error('Failed to load class details', e)
        classDetails.value = null
        classProficiencies.value = []
        classSpellcasting.value = null
        classFeatures.value = []
        classSubclasses.value = []
      }
    }

    return {
      activeTab,
      races,
      classes,
      selectedRace,
      selectedClass,
      raceDetails,
      classDetails,
      raceProficiencies,
      classProficiencies,
      classSpellcasting,
      classFeatures,
      classSubclasses,
      loadRaceDetails,
      loadClassDetails
    }
  }
})
</script>

<style scoped>
.wiki-page {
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

.wiki-container {
  max-width: 1400px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.tabs {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  border-bottom: 2px solid var(--neutral);
}

.tab {
  padding: 1rem 1.5rem;
  background: none;
  border: none;
  color: var(--neutral);
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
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

.tab-content {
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

.selector {
  margin-bottom: 2rem;
}

.selector select {
  width: 100%;
  max-width: 400px;
  padding: 0.75rem;
  border: 2px solid var(--primary);
  border-radius: 6px;
  background: var(--bg);
  color: var(--fg);
  font-size: 1rem;
  cursor: pointer;
  transition: border-color 0.2s;
}

.selector select:focus {
  outline: none;
  border-color: var(--secondary);
  box-shadow: 0 0 0 3px rgba(138, 75, 243, 0.1);
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
  align-items: start;
}

.main-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.side-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.detail-card {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.detail-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.detail-card h2 {
  margin: 0 0 1rem 0;
  color: var(--primary);
  font-size: 1.8rem;
}

.detail-card h3 {
  margin: 0 0 1rem 0;
  color: var(--fg);
  font-size: 1.2rem;
  border-bottom: 2px solid var(--primary);
  padding-bottom: 0.5rem;
}

.detail-card h4 {
  margin: 1rem 0 0.5rem 0;
  color: var(--fg);
  font-size: 1rem;
}

.detail-card p {
  margin: 0 0 0.75rem 0;
  line-height: 1.6;
  color: var(--neutral);
}

.detail-card p:last-child {
  margin-bottom: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  background: var(--neutral-light);
  border-radius: 6px;
}

.stat strong {
  color: var(--primary);
  font-size: 0.9rem;
}

.stat span {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--fg);
}

.list {
  margin: 0;
  padding-left: 1.5rem;
  list-style: square;
}

.list li {
  margin-bottom: 0.5rem;
  color: var(--neutral);
}

.list li strong {
  color: var(--fg);
}

.spell-info {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
}

.spell-section {
  padding: 1rem;
  background: var(--neutral-light);
  border-left: 4px solid var(--primary);
  border-radius: 4px;
}

.spell-section h4 {
  margin: 0 0 0.5rem 0;
}

.desc {
  margin: 0.5rem 0 0 0;
  font-size: 0.9rem;
  color: var(--neutral);
  line-height: 1.5;
  font-style: italic;
}

.choice-item {
  padding: 1rem;
  background: var(--neutral-light);
  border-radius: 4px;
  margin-bottom: 0.75rem;
}

.choice-item p {
  margin: 0;
  font-size: 0.95rem;
}

.more-items {
  font-size: 0.85rem;
  color: var(--primary);
  font-style: italic;
  margin-top: 0.5rem !important;
}

.loading {
  text-align: center;
  padding: 3rem 1rem;
  color: var(--neutral);
  font-size: 1.1rem;
}

@media (max-width: 1024px) {
  .details-grid {
    grid-template-columns: 1fr;
  }

  .page-header h1 {
    font-size: 2rem;
  }
}

@media (max-width: 768px) {
  .tabs {
    flex-direction: column;
    border-bottom: none;
  }

  .tab {
    padding: 0.75rem 1rem;
    border-bottom: 2px solid var(--neutral);
  }

  .tab.active::after {
    display: none;
  }

  .tab.active {
    border-bottom: 2px solid var(--primary);
  }

  .selector select {
    max-width: 100%;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>

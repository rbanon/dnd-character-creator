<template>
  <div class="character-form">
    <div class="form-container">
      <form @submit.prevent class="form-card">
        <h2>Create Your Character</h2>
        <div class="form-grid">
          <div class="form-group">
            <label for="name">Character Name</label>
            <input
              id="name"
              v-model="name"
              type="text"
              placeholder="Enter character name"
            />
          </div>

          <div class="form-group">
            <label for="race">Race</label>
            <select id="race" v-model="selected.race">
              <option value="">Select race</option>
              <option v-for="r in races" :key="r.index" :value="r.index">{{ r.name }}</option>
            </select>
          </div>

          <div class="form-group">
            <label for="class">Class</label>
            <select id="class" v-model="selected.class">
              <option value="">Select class</option>
              <option v-for="c in classes" :key="c.index" :value="c.index">{{ c.name }}</option>
            </select>
          </div>

          <div class="form-group" v-if="subclasses.length">
            <label for="subclass">Subclass</label>
            <select id="subclass" v-model="selected.subclass">
              <option value="">Select subclass</option>
              <option v-for="s in subclasses" :key="s.index" :value="s.index">{{ s.name }}</option>
            </select>
          </div>

          <div class="form-group">
            <label for="alignment">Alignment</label>
            <select id="alignment" v-model="selected.alignment">
              <option value="">Select alignment</option>
              <option v-for="a in alignments" :key="a.index" :value="a.index">{{ a.name }}</option>
            </select>
          </div>

          <div class="form-group full-width">
            <fieldset class="languages">
              <legend>Languages (choose up to 2)</legend>
              <div class="language-list">
                <label v-for="lg in languages" :key="lg.index" class="language-item">
                  <input
                    type="checkbox"
                    :value="lg.index"
                    :checked="selected.languages.includes(lg.index)"
                    @change="onLanguageToggle(lg.index)"
                    :disabled="selected.languages.length >= 2 && !selected.languages.includes(lg.index)"
                  />
                  {{ lg.name }}
                </label>
              </div>
            </fieldset>
          </div>

          <div class="form-group full-width">
            <button type="button" class="create-btn" @click="showSummary = true">Create Character</button>
          </div>
        </div>
      </form>

      <div class="info-card">
        <h3>Character Details</h3>
        
        <!-- Race Proficiencies and Traits -->
        <div v-if="selected.race" class="card-section">
          <h4>Race Info</h4>
          <div v-if="raceProficiencies.length" class="info-group">
            <strong>Proficiencies:</strong>
            <ul class="list">
              <li v-for="p in raceProficiencies" :key="p.index">{{ p.name }}</li>
            </ul>
          </div>
          <div v-if="raceTraits.length" class="info-group">
            <strong>Traits:</strong>
            <ul class="list">
              <li v-for="t in raceTraits" :key="t.index">{{ t.name }}</li>
            </ul>
          </div>
        </div>

        <!-- Class Spellcasting -->
        <div v-if="selected.class && spellcasting" class="card-section">
          <h4>Spellcasting Info</h4>
          <div class="info-group">
            <strong>Spellcasting Ability:</strong>
            <p>{{ spellcasting.spellcasting_ability?.name || 'N/A' }}</p>
          </div>
        </div>

        <!-- Subclass Details -->
        <div v-if="selected.subclass && subclassDetails" class="card-section">
          <h4>Subclass: {{ subclassDetails.name }}</h4>
          <div v-if="subclassDetails.desc" class="info-group">
            <p v-for="(d, idx) in subclassDetails.desc" :key="idx" class="desc">{{ d }}</p>
          </div>
        </div>

        <div v-if="!selected.race && !selected.class && !selected.subclass" class="empty-state">
          <p>Select a race and class to see details</p>
        </div>
      </div>
    </div>

    <!-- Modal Overlay -->
    <div v-if="showSummary" class="modal-overlay" @click.self="showSummary = false">
      <div class="modal-content modal-expanded">
        <div class="modal-header">
          <h2>Full Character Summary</h2>
          <button type="button" class="close-btn" @click="showSummary = false">✕</button>
        </div>
        <div class="modal-body">
          <!-- Basic Info -->
          <div class="summary-section">
            <h3 class="section-title">Character Information</h3>
            <div class="summary-row">
              <span class="summary-label">Name:</span>
              <span class="summary-value">{{ name || '-' }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">Alignment:</span>
              <span class="summary-value">{{ findName(alignments, selected.alignment) }}</span>
            </div>
            <div class="summary-row" v-if="selected.languages.length">
              <span class="summary-label">Languages:</span>
              <span class="summary-value">{{ selected.languages.map(l => findName(languages, l)).join(', ') }}</span>
            </div>
          </div>

          <!-- Race Details -->
          <div v-if="selected.race && fullRaceDetails" class="summary-section">
            <h3 class="section-title">Race: {{ fullRaceDetails.name }}</h3>
            <div class="summary-row">
              <span class="summary-label">Size:</span>
              <span class="summary-value">{{ fullRaceDetails.size }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">Speed:</span>
              <span class="summary-value">{{ fullRaceDetails.speed }} ft.</span>
            </div>
            <div v-if="fullRaceDetails.age" class="summary-row">
              <span class="summary-label">Age:</span>
              <span class="summary-value">{{ fullRaceDetails.age }}</span>
            </div>
            <div v-if="fullRaceDetails.alignment" class="summary-row">
              <span class="summary-label">Alignment:</span>
              <span class="summary-value">{{ fullRaceDetails.alignment }}</span>
            </div>
            <div v-if="fullRaceDetails.ability_bonuses && fullRaceDetails.ability_bonuses.length" class="summary-subsection">
              <strong class="subsection-label">Ability Bonuses:</strong>
              <div class="bonus-list">
                <div v-for="bonus in fullRaceDetails.ability_bonuses" :key="bonus.ability_score.index" class="bonus-item">
                  {{ bonus.ability_score.name }}: +{{ bonus.bonus }}
                </div>
              </div>
            </div>
            <div v-if="fullRaceDetails.languages && fullRaceDetails.languages.length" class="summary-subsection">
              <strong class="subsection-label">Known Languages:</strong>
              <ul class="inline-list">
                <li v-for="lang in fullRaceDetails.languages" :key="lang.index">{{ lang.name }}</li>
              </ul>
            </div>
            <div v-if="fullRaceDetails.traits && fullRaceDetails.traits.length" class="summary-subsection">
              <strong class="subsection-label">Traits:</strong>
              <ul class="inline-list">
                <li v-for="trait in fullRaceDetails.traits" :key="trait.index">{{ trait.name }}</li>
              </ul>
            </div>
            <div v-if="raceProficiencies.length" class="summary-subsection">
              <strong class="subsection-label">Proficiencies:</strong>
              <ul class="inline-list">
                <li v-for="prof in raceProficiencies" :key="prof.index">{{ prof.name }}</li>
              </ul>
            </div>
          </div>

          <!-- Class Details -->
          <div v-if="selected.class && fullClassDetails" class="summary-section">
            <h3 class="section-title">Class: {{ fullClassDetails.name }}</h3>
            <div class="summary-row">
              <span class="summary-label">Hit Die:</span>
              <span class="summary-value">d{{ fullClassDetails.hit_die }}</span>
            </div>
            <div v-if="spellcasting" class="summary-subsection">
              <strong class="subsection-label">Spellcasting Ability:</strong>
              <p class="subsection-value">{{ spellcasting.spellcasting_ability?.name || 'N/A' }}</p>
            </div>
            <div v-if="classFeatures && classFeatures.length" class="summary-subsection">
              <strong class="subsection-label">Class Features:</strong>
              <ul class="inline-list">
                <li v-for="feat in classFeatures.slice(0, 5)" :key="feat.index">{{ feat.name }}</li>
              </ul>
              <p v-if="classFeatures.length > 5" class="text-muted">+{{ classFeatures.length - 5 }} more</p>
            </div>
          </div>

          <!-- Subclass Details -->
          <div v-if="selected.subclass && subclassDetails" class="summary-section">
            <h3 class="section-title">Subclass: {{ subclassDetails.name }}</h3>
            <div v-if="subclassDetails.desc && subclassDetails.desc.length" class="subsection-description">
              <p v-for="(d, idx) in subclassDetails.desc.slice(0, 3)" :key="idx">{{ d }}</p>
              <p v-if="subclassDetails.desc.length > 3" class="text-muted">...</p>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn-cancel" @click="showSummary = false">Cancel</button>
          <button type="button" class="btn-confirm">Confirm & Create</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, watch } from 'vue'
import api from '@/api/api'

export default defineComponent({
  name: 'CharacterForm',
  setup() {
    const name = ref('')
    const races = ref<any[]>([])
    const classes = ref<any[]>([])
    const alignments = ref<any[]>([])
    const languages = ref<any[]>([])
    const subclasses = ref<any[]>([])
    const raceProficiencies = ref<any[]>([])
    const raceTraits = ref<any[]>([])
    const spellcasting = ref<any>(null)
    const subclassDetails = ref<any>(null)
    const showSummary = ref(false)
    const fullRaceDetails = ref<any>(null)
    const fullClassDetails = ref<any>(null)
    const classFeatures = ref<any[]>([])
    const selected = ref({ race: '', class: '', subclass: '', alignment: '', languages: [] as string[] })

    function findName(list: any[], idx: string) {
      const it = list.find((x: any) => x.index === idx)
      return it ? it.name : '-'
    }

    onMounted(async () => {
      try {
        const [rRes, cRes, aRes, lRes] = await Promise.all([api.getRaces(), api.getClasses(), api.getAlignments(), api.getLanguages()])
        races.value = rRes.results || []
        classes.value = cRes.results || []
        alignments.value = aRes.results || []
        languages.value = lRes.results || []
      } catch (e) {
        console.error('Failed to load core lists', e)
      }
    })

    watch(() => selected.value.class, async (cls) => {
      if (!cls) { 
        subclasses.value = []
        spellcasting.value = null
        fullClassDetails.value = null
        classFeatures.value = []
        return 
      }
      try {
        const [sRes, scRes, dRes, fRes] = await Promise.all([
          api.getSubclassesForClass(cls),
          api.getSpellcasting(cls),
          api.getClassDetails(cls),
          api.getClassFeatures(cls)
        ])
        subclasses.value = sRes.results || []
        spellcasting.value = scRes
        fullClassDetails.value = dRes
        classFeatures.value = fRes.results || []
      } catch (e) {
        console.error('Failed to load class data for', cls, e)
        subclasses.value = []
        spellcasting.value = null
        fullClassDetails.value = null
        classFeatures.value = []
      }
    })

    watch(() => selected.value.race, async (race) => {
      if (!race) { 
        raceProficiencies.value = []
        raceTraits.value = []
        fullRaceDetails.value = null
        return 
      }
      try {
        const [pRes, tRes, dRes] = await Promise.all([
          api.getRaceProficiencies(race),
          api.getRaceTraits(race),
          api.getRaceDetails(race)
        ])
        raceProficiencies.value = pRes.results || []
        raceTraits.value = tRes.results || []
        fullRaceDetails.value = dRes
      } catch (e) {
        console.error('Failed to load race proficiencies/traits for', race, e)
        raceProficiencies.value = []
        raceTraits.value = []
        fullRaceDetails.value = null
      }
    })

    watch(() => selected.value.subclass, async (subclass) => {
      if (!subclass) { subclassDetails.value = null; return }
      try {
        const dRes = await api.getSubclassDetails(subclass)
        subclassDetails.value = dRes
      } catch (e) {
        console.error('Failed to load subclass details for', subclass, e)
        subclassDetails.value = null
      }
    })

    function onLanguageToggle(langIndex: string) {
      const idx = selected.value.languages.indexOf(langIndex)
      if (idx !== -1) {
        selected.value.languages.splice(idx, 1)
      } else if (selected.value.languages.length < 2) {
        selected.value.languages.push(langIndex)
      }
    }

    return { name, races, classes, alignments, languages, subclasses, raceProficiencies, raceTraits, spellcasting, subclassDetails, selected, showSummary, findName, onLanguageToggle, fullRaceDetails, fullClassDetails, classFeatures }
  }
})
</script>

<style scoped>
.character-form {
  margin: 0 auto;
  padding: 2rem 1rem;
  max-width: 60%;
}

.form-container {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
  align-items: start;
}

.form-card {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.form-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.form-card h2 {
  margin: 0 0 1.5rem 0;
  color: var(--primary);
  font-size: 1.5rem;
  border-bottom: 2px solid var(--primary);
  padding-bottom: 0.75rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-group label {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--fg);
}

input[type="text"],
select,
input[type="checkbox"] {
  padding: 0.65rem 0.75rem;
  border: 2px solid var(--neutral);
  border-radius: 6px;
  background: var(--bg);
  color: var(--fg);
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

input[type="text"]:focus,
select:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(138, 75, 243, 0.1);
}

input[type="checkbox"] {
  cursor: pointer;
  width: 18px;
  height: 18px;
}

.languages {
  border: 2px solid var(--primary);
  border-radius: 6px;
  padding: 1.25rem;
  margin: 0;
  background: var(--bg);
}

.languages legend {
  font-weight: 600;
  padding: 0 0.5rem;
  color: var(--fg);
  font-size: 1rem;
}

.language-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  margin-top: 0.75rem;
}

.language-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  cursor: pointer;
}

.language-item input[type="checkbox"]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.create-btn {
  width: 100%;
  padding: 0.85rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  font-size: 1rem;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 8px rgba(138, 75, 243, 0.3);
}

.create-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(138, 75, 243, 0.5);
}

.create-btn:active {
  transform: translateY(0);
}

/* Info Card Styles */
.info-card {
  background: var(--bg);
  border: 1px solid var(--neutral);
  border-radius: 8px;
  padding: 1.5rem;
  max-height: 80vh;
  overflow-y: auto;
  position: sticky;
  top: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.info-card h3 {
  margin: 0 0 1.5rem 0;
  color: var(--fg);
  font-size: 1.25rem;
  border-bottom: 2px solid var(--primary);
  padding-bottom: 0.75rem;
}

.card-section {
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--neutral);
}

.card-section:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.card-section h4 {
  margin: 0 0 0.75rem 0;
  color: var(--primary);
  font-size: 1rem;
  font-weight: 600;
}

.info-group {
  margin-bottom: 0.75rem;
}

.info-group strong {
  color: var(--fg);
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.info-group p {
  margin: 0 0 0.5rem 0;
  color: var(--neutral);
  font-size: 0.9rem;
  line-height: 1.5;
}

.list {
  margin: 0;
  padding-left: 1.5rem;
  color: var(--neutral);
  font-size: 0.9rem;
  list-style: square;
}

.list li {
  margin-bottom: 0.35rem;
}

.desc {
  margin: 0 0 0.5rem 0;
  color: var(--neutral);
  font-size: 0.85rem;
  line-height: 1.5;
  font-style: italic;
}

.desc:last-child {
  margin-bottom: 0;
}

.empty-state {
  text-align: center;
  padding: 2rem 1rem;
  color: var(--neutral);
  font-size: 0.9rem;
}

.empty-state p {
  margin: 0;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: var(--bg);
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp 0.3s ease-out;
}

.modal-content.modal-expanded {
  max-width: 800px;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid var(--neutral);
}

.modal-header h2 {
  margin: 0;
  color: var(--primary);
  font-size: 1.25rem;
}

.close-btn {
  background: none;
  border: none;
  color: var(--neutral);
  cursor: pointer;
  font-size: 1.5rem;
  padding: 0.25rem;
  line-height: 1;
  transition: color 0.2s;
}

.close-btn:hover {
  color: var(--fg);
}

.modal-body {
  padding: 1.5rem;
}

.summary-section {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid var(--neutral);
}

.summary-section:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.section-title {
  margin: 0 0 1rem 0;
  color: var(--primary);
  font-size: 1.1rem;
  font-weight: 700;
}

.summary-subsection {
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--neutral-light);
}

.subsection-label {
  display: block;
  color: var(--fg);
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
}

.subsection-value {
  margin: 0;
  color: var(--neutral);
  font-size: 0.9rem;
}

.subsection-description {
  background: var(--bg-secondary);
  padding: 1rem;
  border-radius: 6px;
  border-left: 3px solid var(--primary);
  margin-top: 0.75rem;
}

.subsection-description p {
  margin: 0 0 0.5rem 0;
  color: var(--neutral);
  font-size: 0.9rem;
  line-height: 1.5;
}

.subsection-description p:last-child {
  margin-bottom: 0;
}

.bonus-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.bonus-item {
  padding: 0.5rem;
  background: var(--bg-secondary);
  border-radius: 4px;
  color: var(--neutral);
  font-size: 0.9rem;
  border: 1px solid var(--neutral-light);
}

.inline-list {
  margin: 0.5rem 0 0 0;
  padding-left: 1.5rem;
  color: var(--neutral);
  font-size: 0.9rem;
  list-style-type: disc;
}

.inline-list li {
  margin-bottom: 0.35rem;
}

.text-muted {
  color: var(--neutral-light);
  font-size: 0.85rem;
  font-style: italic;
  margin: 0.5rem 0 0 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.95rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--neutral);
}

.summary-row:last-child {
  border-bottom: none;
}

.summary-label {
  font-weight: 600;
  color: var(--fg);
}

.summary-value {
  color: var(--neutral);
  text-align: right;
  flex: 1;
}

.modal-footer {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  border-top: 1px solid var(--neutral);
}

.btn-cancel,
.btn-confirm {
  flex: 1;
  padding: 0.85rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.2s;
}

.btn-cancel {
  background: var(--neutral);
  color: var(--fg);
}

.btn-cancel:hover {
  background: var(--neutral-dark);
  color: white;
}

.btn-confirm {
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  color: white;
  box-shadow: 0 2px 8px rgba(138, 75, 243, 0.3);
}

.btn-confirm:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(138, 75, 243, 0.5);
}

@media (max-width: 1024px) {
  .form-container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .info-card {
    position: static;
    max-height: none;
  }
}

@media (max-width: 768px) {
  .character-form {
    padding: 1rem;
  }

  .form-card {
    padding: 1.5rem;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .language-list {
    grid-template-columns: 1fr;
  }

  .modal-content {
    width: 95%;
  }

  .form-group label {
    font-size: 0.85rem;
  }
}
</style>

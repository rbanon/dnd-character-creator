<template>
  <div class="character-form">
    <Card>
      <template #title>Create Your Character</template>
      <form @submit.prevent>
        <div class="form-grid">
          <div class="form-group">
            <label for="name">Character Name</label>
            <InputText
              id="name"
              v-model="name"
              placeholder="Enter character name"
              class="w-full"
            />
          </div>

          <div class="form-group">
            <label for="race">Race</label>
            <Dropdown
              id="race"
              v-model="selected.race"
              :options="races"
              option-label="name"
              option-value="index"
              placeholder="Select race"
              class="w-full"
            />
            <div class="proficiencies" v-if="raceProficiencies.length">
              <small><strong>Proficiencies:</strong> {{ raceProficiencies.map(p => p.name).join(', ') }}</small>
            </div>
            <div class="traits" v-if="raceTraits.length">
              <small><strong>Traits:</strong> {{ raceTraits.map(t => t.name).join(', ') }}</small>
            </div>
          </div>

          <div class="form-group">
            <label for="class">Class</label>
            <Dropdown
              id="class"
              v-model="selected.class"
              :options="classes"
              option-label="name"
              option-value="index"
              placeholder="Select class"
              class="w-full"
            />
          </div>

          <div class="form-group" v-if="subclasses.length">
            <label for="subclass">Subclass</label>
            <Dropdown
              id="subclass"
              v-model="selected.subclass"
              :options="subclasses"
              option-label="name"
              option-value="index"
              placeholder="Select subclass"
              class="w-full"
            />
          </div>

          <div class="form-group">
            <label for="alignment">Alignment</label>
            <Dropdown
              id="alignment"
              v-model="selected.alignment"
              :options="alignments"
              option-label="name"
              option-value="index"
              placeholder="Select alignment"
              class="w-full"
            />
          </div>

          <div class="form-group full-width">
            <label>Languages (choose up to 2)</label>
            <div class="language-list">
              <div v-for="lg in languages" :key="lg.index" class="language-item">
                <Checkbox
                  :input-id="`lang-${lg.index}`"
                  :value="lg.index"
                  v-model="selected.languages"
                  :disabled="selected.languages.length >= 2 && !selected.languages.includes(lg.index)"
                  @change="onLanguageToggle(lg.index)"
                />
                <label :for="`lang-${lg.index}`">{{ lg.name }}</label>
              </div>
            </div>
          </div>
        </div>
      </form>
    </Card>

    <Card class="summary-card">
      <template #title>Character Summary</template>
      <div class="summary">
        <Divider />
        <div class="summary-row">
          <span class="summary-label">Name:</span>
          <span class="summary-value">{{ name || '-' }}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Race:</span>
          <span class="summary-value">{{ findName(races, selected.race) }}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Class:</span>
          <span class="summary-value">{{ findName(classes, selected.class) }}</span>
        </div>
        <div class="summary-row" v-if="selected.subclass">
          <span class="summary-label">Subclass:</span>
          <span class="summary-value">{{ findName(subclasses, selected.subclass) }}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Alignment:</span>
          <span class="summary-value">{{ findName(alignments, selected.alignment) }}</span>
        </div>
        <div class="summary-row" v-if="selected.languages.length">
          <span class="summary-label">Languages:</span>
          <span class="summary-value">{{ selected.languages.map(l => findName(languages, l)).join(', ') }}</span>
        </div>
        <Divider />
        <Button label="Create Character" icon="pi pi-check" class="mb-0" />
      </div>
    </Card>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, watch } from 'vue'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import Checkbox from 'primevue/checkbox'
import Divider from 'primevue/divider'
import Button from 'primevue/button'
import api from '@/api/api'

export default defineComponent({
  name: 'CharacterForm',
  components: { Card, InputText, Dropdown, Checkbox, Divider, Button },
  setup() {
    const name = ref('')
    const races = ref<any[]>([])
    const classes = ref<any[]>([])
    const alignments = ref<any[]>([])
    const languages = ref<any[]>([])
    const subclasses = ref<any[]>([])
    const raceProficiencies = ref<any[]>([])
    const raceTraits = ref<any[]>([])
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
      if (!cls) { subclasses.value = [] ; return }
      try {
        const sRes = await api.getSubclassesForClass(cls)
        subclasses.value = sRes.results || []
      } catch (e) {
        console.error('Failed to load subclasses for class', cls, e)
        subclasses.value = []
      }
    })

    watch(() => selected.value.race, async (race) => {
      if (!race) { raceProficiencies.value = [] ; raceTraits.value = []; return }
      try {
        const [pRes, tRes] = await Promise.all([
          api.getRaceProficiencies(race),
          api.getRaceTraits(race)
        ])
        raceProficiencies.value = pRes.results || []
        raceTraits.value = tRes.results || []
      } catch (e) {
        console.error('Failed to load race proficiencies/traits for', race, e)
        raceProficiencies.value = []
        raceTraits.value = []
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

    return { name, races, classes, alignments, languages, subclasses, raceProficiencies, raceTraits, selected, findName, onLanguageToggle }
  }
})
</script>

<style scoped>
.character-form {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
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

.proficiencies,
.traits {
  margin-top: 0.5rem;
  padding: 0.5rem;
  background: var(--neutral-light);
  border-radius: 4px;
  font-size: 0.85rem;
}

.language-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.language-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.language-item label {
  font-weight: normal;
  margin: 0;
}

.summary-card {
  grid-row: 1;
  height: fit-content;
  position: sticky;
  top: 2rem;
}

.summary {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  font-size: 0.95rem;
}

.summary-label {
  font-weight: 600;
  color: var(--fg);
}

.summary-value {
  color: var(--neutral);
  text-align: right;
}

@media (max-width: 768px) {
  .character-form {
    grid-template-columns: 1fr;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .language-list {
    grid-template-columns: 1fr;
  }

  .summary-card {
    position: static;
  }
}
</style>

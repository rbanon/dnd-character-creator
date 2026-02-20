<template>
  <form @submit.prevent>
    <label>
      Name
      <input v-model="name" placeholder="Enter character name" />
    </label>

    <label>
      Race
      <select v-model="selected.race">
        <option value="">Select race</option>
        <option v-for="r in races" :key="r.index" :value="r.index">{{ r.name }}</option>
      </select>
    </label>
    <div class="proficiencies" v-if="raceProficiencies.length">
      <small><strong>Proficiencies:</strong> {{ raceProficiencies.map(p => p.name).join(', ') }}</small>
    </div>
    <div class="traits" v-if="raceTraits.length">
      <small><strong>Traits:</strong> {{ raceTraits.map(t => t.name).join(', ') }}</small>
    </div>

    <label>
      Class
      <select v-model="selected.class">
        <option value="">Select class</option>
        <option v-for="c in classes" :key="c.index" :value="c.index">{{ c.name }}</option>
      </select>
    </label>

    <label v-if="subclasses.length">
      Subclass
      <select v-model="selected.subclass">
        <option value="">Select subclass</option>
        <option v-for="s in subclasses" :key="s.index" :value="s.index">{{ s.name }}</option>
      </select>
    </label>

    <label>
      Alignment
      <select v-model="selected.alignment">
        <option value="">Select alignment</option>
        <option v-for="a in alignments" :key="a.index" :value="a.index">{{ a.name }}</option>
      </select>
    </label>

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

    <div class="summary">
      <h3>Summary</h3>
      <p><strong>Name:</strong> {{ name || '-' }}</p>
      <p><strong>Race:</strong> {{ findName(races, selected.race) }}</p>
      <p><strong>Class:</strong> {{ findName(classes, selected.class) }}</p>
      <p v-if="selected.subclass"><strong>Subclass:</strong> {{ findName(subclasses, selected.subclass) }}</p>
      <p><strong>Alignment:</strong> {{ findName(alignments, selected.alignment) }}</p>
      <p v-if="selected.languages && selected.languages.length"><strong>Languages:</strong> {{ selected.languages.map(l => findName(languages, l)).join(', ') }}</p>
    </div>
  </form>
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
      // fetch subclasses for the selected class using class-specific endpoint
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
        // currently selected -> remove
        selected.value.languages.splice(idx, 1)
        return
      }
      // not selected -> add only if under limit
      if (selected.value.languages.length < 2) {
        selected.value.languages.push(langIndex)
      }
    }

    return { name, races, classes, alignments, languages, subclasses, raceProficiencies, raceTraits, selected, findName, onLanguageToggle }
  }
})
</script>

<style scoped>
form { display:grid; gap:0.75rem; max-width:640px }
label { display:flex; flex-direction:column }
select, input { padding:0.5rem; border-radius:6px; border:1px solid var(--neutral) }
.summary { margin-top:1rem; background:var(--neutral-light); color:var(--neutral-dark); padding:0.75rem; border-radius:6px }
.proficiencies small, .traits small { color: var(--neutral); }
.languages .language-item { display:block; margin:0.25rem 0 }
</style>

const BASE = 'https://www.dnd5eapi.co/api/2014'

async function fetchList(path: string) {
  const res = await fetch(`${BASE}/${path}`)
  if (!res.ok) throw new Error(`Fetch ${path} failed: ${res.status}`)
  return res.json()
}

export async function getRaces() { return fetchList('races') }
export async function getClasses() { return fetchList('classes') }
export async function getAlignments() { return fetchList('alignments') }
export async function getAlignment(index: string) { return fetchList(`alignments/${index}`) }
export async function getLanguages() { return fetchList('languages') }
export async function getLanguage(index: string) { return fetchList(`languages/${index}`) }
export async function getSubclassesForClass(classIndex: string) {
  return fetchList(`classes/${classIndex}/subclasses`)
}
export async function getRuleSections() { return fetchList('rule-section') }
export async function getConditions() { return fetchList('conditions') }
export async function getDamageTypes() { return fetchList('damage-types') }
export async function getMagicSchools() { return fetchList('magic-schools') }
export async function getRaceProficiencies(raceIndex: string) { return fetchList(`races/${raceIndex}/proficiencies`) }
export async function getRaceTraits(raceIndex: string) { return fetchList(`races/${raceIndex}/traits`) }
export async function getSpellcasting(classIndex: string) {
  try {
    return await fetchList(`classes/${classIndex}/spellcasting`)
  } catch (e) {
    return null
  }
}
export async function getSubclassDetails(subclassIndex: string) { return fetchList(`subclasses/${subclassIndex}`) }
export async function getRaceDetails(raceIndex: string) { return fetchList(`races/${raceIndex}`) }
export async function getClassDetails(classIndex: string) { return fetchList(`classes/${classIndex}`) }
export async function getClassProficiencies(classIndex: string) { return fetchList(`classes/${classIndex}/proficiencies`) }
export async function getClassFeatures(classIndex: string) { return fetchList(`classes/${classIndex}/features`) }
export async function getClassSubclasses(classIndex: string) { return fetchList(`classes/${classIndex}/subclasses`) }
export async function getRules() { return fetchList('rules') }
export async function getRule(index: string) { return fetchList(`rules/${index}`) }
export async function getRuleSection(index: string) { return fetchList(`rule-sections/${index}`) }
export async function getCondition(index: string) { return fetchList(`conditions/${index}`) }
export async function getDamageType(index: string) { return fetchList(`damage-types/${index}`) }
export async function getMagicSchool(index: string) { return fetchList(`magic-schools/${index}`) }

export default { getRaces, getClasses, getSubclassesForClass, getRuleSections, getConditions, getDamageTypes, getMagicSchools, getAlignments, getAlignment, getLanguages, getLanguage, getRaceProficiencies, getRaceTraits, getSpellcasting, getSubclassDetails, getRaceDetails, getClassDetails, getClassProficiencies, getClassFeatures, getClassSubclasses, getRules, getRule, getRuleSection, getCondition, getDamageType, getMagicSchool }

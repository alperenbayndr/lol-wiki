import { normalizeForSearch } from './text.js'

// api siniflari ingilizce veriyor turkceye ceviriyorum
export const ROLES = [
  { value: 'Fighter', label: 'Dövüşçü' },
  { value: 'Tank', label: 'Tank' },
  { value: 'Mage', label: 'Büyücü' },
  { value: 'Assassin', label: 'Suikastçı' },
  { value: 'Marksman', label: 'Nişancı' },
  { value: 'Support', label: 'Destek' },
]

export function roleLabel(role) {
  const found = ROLES.find((r) => r.value === role)
  return found ? found.label : role
}

// zorluk 0 ile 10 arasi geliyor 3 gruba ayirdim
export const DIFFICULTIES = [
  { value: 'easy', label: 'Kolay', min: 0, max: 3 },
  { value: 'medium', label: 'Orta', min: 4, max: 7 },
  { value: 'hard', label: 'Zor', min: 8, max: 10 },
]

export function difficultyLabel(score) {
  const found = DIFFICULTIES.find((d) => score >= d.min && score <= d.max)
  return found ? found.label : '-'
}

export const CHAMPION_SORTS = [
  { value: 'name', label: 'İsim (A-Z)' },
  { value: 'easy-first', label: 'Önce kolaylar' },
  { value: 'hard-first', label: 'Önce zorlar' },
]

// arama filtre ve siralama ayri fonksiyon olunca test edebiliyorum
export function filterChampions(champions, { query = '', role = '', difficulty = '', sort = 'name', onlyFavorites = false, favorites = [] } = {}) {
  const search = normalizeForSearch(query)
  const difficultyRange = DIFFICULTIES.find((d) => d.value === difficulty)

  const result = champions.filter((champion) => {
    const nameAndTitle = normalizeForSearch(champion.name + champion.title)
    if (search && !nameAndTitle.includes(search)) return false
    if (role && !champion.tags.includes(role)) return false
    if (difficultyRange && (champion.info.difficulty < difficultyRange.min || champion.info.difficulty > difficultyRange.max)) return false
    if (onlyFavorites && !favorites.includes(champion.id)) return false
    return true
  })

  // once isme gore siraliyorum esit zorluktakiler alfabetik kalsin
  result.sort((a, b) => a.name.localeCompare(b.name, 'tr'))
  if (sort === 'easy-first') result.sort((a, b) => a.info.difficulty - b.info.difficulty)
  if (sort === 'hard-first') result.sort((a, b) => b.info.difficulty - a.info.difficulty)

  return result
}

// gunun sampiyonu ve gunun playi icin gun sayisini liste uzunluguna bolup kalani aliyorum
// boylece her gun farkli ama gun icinde ayni cikiyor
export function pickOfTheDay(list, date = new Date()) {
  if (list.length === 0) return null
  const dayNumber = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000)
  return list[dayNumber % list.length]
}

// benzer sampiyonlar ayni siniftan ilk 6 tane
export function similarChampions(champions, champion) {
  return champions
    .filter((other) => other.id !== champion.id && other.tags[0] === champion.tags[0])
    .slice(0, 6)
}

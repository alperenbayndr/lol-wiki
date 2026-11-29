import { normalizeForSearch } from './text.js'

export const ITEM_CATEGORIES = [
  { value: 'Damage', label: 'Saldırı Gücü' },
  { value: 'CriticalStrike', label: 'Kritik Vuruş' },
  { value: 'AttackSpeed', label: 'Saldırı Hızı' },
  { value: 'SpellDamage', label: 'Yetenek Gücü' },
  { value: 'Health', label: 'Can' },
  { value: 'Armor', label: 'Zırh' },
  { value: 'SpellBlock', label: 'Büyü Direnci' },
  { value: 'Mana', label: 'Mana' },
  { value: 'Boots', label: 'Ayakkabı' },
  { value: 'Consumable', label: 'Tüketilebilir' },
]

export const ITEM_TIERS = [
  { value: 'basic', label: 'Temel' },
  { value: 'epic', label: 'Ara eşya' },
  { value: 'legendary', label: 'Tamamlanmış' },
]

export const ITEM_SORTS = [
  { value: 'cheap-first', label: 'Ucuzdan pahalıya' },
  { value: 'expensive-first', label: 'Pahalıdan ucuza' },
  { value: 'name', label: 'İsim (A-Z)' },
]

// hicbir esyadan yapilmiyorsa temel hem yapiliyor hem donusuyorsa ara esya sadece yapiliyorsa tamamlanmis
export function itemTier(item) {
  const hasFrom = item.from && item.from.length > 0
  const hasInto = item.into && item.into.length > 0
  if (!hasFrom) return 'basic'
  if (hasInto) return 'epic'
  return 'legendary'
}

export function tierLabel(tier) {
  const found = ITEM_TIERS.find((t) => t.value === tier)
  return found ? found.label : ''
}

// api aram arena gibi modlarin esyalarini da veriyor sadece sihirdar vadisi (harita 11) kalsin
// ayni isimde birden fazla varsa ilkini aliyorum
export function riftItems(items) {
  const sorted = [...items].sort((a, b) => Number(a.id) - Number(b.id))
  const result = []
  const addedNames = []

  for (const item of sorted) {
    const inRift = item.maps && item.maps['11']
    const canBuy = item.gold && item.gold.purchasable && item.inStore !== false
    const special = item.hideFromAll || item.requiredChampion || item.requiredAlly
    if (inRift && canBuy && !special && !addedNames.includes(item.name)) {
      result.push(item)
      addedNames.push(item.name)
    }
  }
  return result
}

export function filterItems(items, { query = '', category = '', tier = '', sort = 'cheap-first' } = {}) {
  const search = normalizeForSearch(query)

  const result = items.filter((item) => {
    const text = normalizeForSearch(item.name + (item.plaintext || '') + (item.colloq || ''))
    if (search && !text.includes(search)) return false
    if (category && !(item.tags || []).includes(category)) return false
    if (tier && itemTier(item) !== tier) return false
    return true
  })

  result.sort((a, b) => a.name.localeCompare(b.name, 'tr'))
  if (sort === 'cheap-first') result.sort((a, b) => a.gold.total - b.gold.total)
  if (sort === 'expensive-first') result.sort((a, b) => b.gold.total - a.gold.total)

  return result
}

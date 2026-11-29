import { describe, it, expect } from 'vitest'
import { riftItems, filterItems, itemTier } from './items.js'

const base = { maps: { 11: true }, gold: { purchasable: true, total: 300 }, tags: [] }

const items = [
  { ...base, id: '1001', name: 'Çizme', plaintext: 'Hareket Hızını arttırır', tags: ['Boots'], into: ['3006'] },
  { ...base, id: '1038', name: 'B. F. Kılıcı', gold: { purchasable: true, total: 1300 }, tags: ['Damage'], into: ['3031'] },
  { ...base, id: '3031', name: 'Ebedi Kılıç', gold: { purchasable: true, total: 3450 }, tags: ['Damage', 'CriticalStrike'], from: ['1038'] },
  { ...base, id: '3006', name: 'Berserker Tozlukları', gold: { purchasable: true, total: 1100 }, tags: ['Boots', 'AttackSpeed'], from: ['1001'] },
  // arena kopyasi elenmeli
  { ...base, id: '223031', name: 'Ebedi Kılıç', gold: { purchasable: true, total: 3450 }, tags: ['Damage'] },
  // satin alinamayan elenmeli
  { ...base, id: '9999', name: 'Gizli Eşya', gold: { purchasable: false, total: 0 } },
  // sihirdar vadisinde olmayan elenmeli
  { ...base, id: '8888', name: 'ARAM Eşyası', maps: { 11: false, 12: true } },
]

describe('riftItems', () => {
  it('sadece Sihirdar Vadisi mağazasındaki eşyaları bırakır ve kopyaları siler', () => {
    const ids = riftItems(items).map((item) => item.id)
    expect(ids).toEqual(['1001', '1038', '3006', '3031'])
  })
})

describe('itemTier', () => {
  it('yapım ağacındaki yere göre seviye verir', () => {
    expect(itemTier(items[0])).toBe('basic')
    expect(itemTier(items[2])).toBe('legendary')
    expect(itemTier({ from: ['1001'], into: ['3999'] })).toBe('epic')
  })
})

describe('filterItems', () => {
  const rift = riftItems(items)
  it('varsayılan olarak ucuzdan pahalıya sıralar', () => {
    expect(filterItems(rift).map((item) => item.id)).toEqual(['1001', '3006', '1038', '3031'])
  })
  it('kategoriye göre filtreler', () => {
    expect(filterItems(rift, { category: 'Boots' }).map((item) => item.id)).toEqual(['1001', '3006'])
  })
  it('Türkçe karakterli arama yapar', () => {
    expect(filterItems(rift, { query: 'cizme' }).map((item) => item.id)).toEqual(['1001'])
  })
  it('seviyeye göre filtreler', () => {
    expect(filterItems(rift, { tier: 'legendary' }).map((item) => item.id)).toEqual(['3006', '3031'])
  })
})

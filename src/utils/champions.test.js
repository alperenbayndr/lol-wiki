import { describe, it, expect } from 'vitest'
import { filterChampions, pickOfTheDay, similarChampions, difficultyLabel } from './champions.js'

// test icin kucuk ornek liste
const champions = [
  { id: 'Ahri', name: 'Ahri', title: 'Dokuz Kuyruklu Tilki', tags: ['Mage', 'Assassin'], info: { difficulty: 5 }, stats: { hp: 590 } },
  { id: 'Garen', name: 'Garen', title: "Demacia'nın Kudreti", tags: ['Fighter', 'Tank'], info: { difficulty: 2 }, stats: { hp: 690 } },
  { id: 'Kaisa', name: "Kai'Sa", title: 'Boşluğun Kızı', tags: ['Marksman'], info: { difficulty: 6 }, stats: { hp: 640 } },
  { id: 'Zed', name: 'Zed', title: 'Gölgelerin Efendisi', tags: ['Assassin'], info: { difficulty: 7 }, stats: { hp: 654 } },
  { id: 'Lux', name: 'Lux', title: 'Işığın Hanımı', tags: ['Mage', 'Support'], info: { difficulty: 5 }, stats: { hp: 580 } },
]

describe('filterChampions', () => {
  it('filtre yokken hepsini isme göre sıralı döner', () => {
    const names = filterChampions(champions).map((c) => c.name)
    expect(names).toEqual(['Ahri', 'Garen', "Kai'Sa", 'Lux', 'Zed'])
  })
  it('isimle arar, noktalama farkını yok sayar', () => {
    expect(filterChampions(champions, { query: 'kaisa' }).map((c) => c.id)).toEqual(['Kaisa'])
  })
  it('unvanla da arar', () => {
    expect(filterChampions(champions, { query: 'tilki' }).map((c) => c.id)).toEqual(['Ahri'])
  })
  it('sınıfa göre filtreler (ikinci sınıf da sayılır)', () => {
    expect(filterChampions(champions, { role: 'Assassin' }).map((c) => c.id)).toEqual(['Ahri', 'Zed'])
  })
  it('zorluğa göre filtreler', () => {
    expect(filterChampions(champions, { difficulty: 'easy' }).map((c) => c.id)).toEqual(['Garen'])
  })
  it('sadece favorileri gösterebilir', () => {
    const result = filterChampions(champions, { onlyFavorites: true, favorites: ['Zed', 'Lux'] })
    expect(result.map((c) => c.id)).toEqual(['Lux', 'Zed'])
  })
  it('zorluğa göre sıralar', () => {
    expect(filterChampions(champions, { sort: 'hard-first' })[0].id).toBe('Zed')
    expect(filterChampions(champions, { sort: 'easy-first' })[0].id).toBe('Garen')
  })
  it('orijinal diziyi değiştirmez', () => {
    const copy = [...champions]
    filterChampions(champions, { sort: 'hard-first' })
    expect(champions).toEqual(copy)
  })
})

describe('pickOfTheDay', () => {
  it('aynı gün için hep aynı şampiyonu seçer', () => {
    const morning = new Date(2026, 10, 29, 9, 0)
    const night = new Date(2026, 10, 29, 23, 0)
    expect(pickOfTheDay(champions, morning)).toBe(pickOfTheDay(champions, night))
  })
  it('ertesi gün farklı şampiyon seçer', () => {
    const today = pickOfTheDay(champions, new Date(2026, 10, 29))
    const tomorrow = pickOfTheDay(champions, new Date(2026, 10, 30))
    expect(today).not.toBe(tomorrow)
  })
  it('boş listede null döner', () => {
    expect(pickOfTheDay([])).toBeNull()
  })
})

describe('similarChampions', () => {
  it('aynı ana sınıftakileri döner, kendisini dahil etmez', () => {
    const result = similarChampions(champions, champions[0])
    expect(result.map((c) => c.id)).toEqual(['Lux'])
  })
})

describe('difficultyLabel', () => {
  it('puanı gruba çevirir', () => {
    expect(difficultyLabel(2)).toBe('Kolay')
    expect(difficultyLabel(5)).toBe('Orta')
    expect(difficultyLabel(9)).toBe('Zor')
  })
})

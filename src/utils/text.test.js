import { describe, it, expect } from 'vitest'
import { normalizeForSearch, stripTags, formatGold } from './text.js'

describe('normalizeForSearch', () => {
  it('büyük/küçük harf ve noktalama farkını yok sayar', () => {
    expect(normalizeForSearch("Kai'Sa")).toBe('kaisa')
    expect(normalizeForSearch('Dr. Mundo')).toBe('drmundo')
  })
  it('Türkçe karakterleri sadeleştirir', () => {
    expect(normalizeForSearch('Çizme')).toBe('cizme')
    expect(normalizeForSearch('Hâkimiyet')).toBe('hakimiyet')
    expect(normalizeForSearch('IŞIK')).toBe('isik')
  })
})

describe('stripTags', () => {
  it('oyun içi etiketleri siler, <br> satır sonuna döner', () => {
    const raw = '<mainText><stats><attention>25</attention> Hareket Hızı</stats><br><br></mainText>'
    expect(stripTags(raw)).toBe('25 Hareket Hızı')
  })
  it('düz metni değiştirmez', () => {
    expect(stripTags('Ahri küresini fırlatır.')).toBe('Ahri küresini fırlatır.')
  })
})

describe('formatGold', () => {
  it('binlik ayıracı ekler', () => {
    expect(formatGold(3400)).toBe('3.400')
  })
})

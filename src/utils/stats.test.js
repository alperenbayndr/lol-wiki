import { describe, it, expect } from 'vitest'
import { growthMultiplier, statAtLevel, attackSpeedAtLevel, statsAtLevel, clampLevel } from './stats.js'

// ahrinin statlarindan bir kismi
const ahriStats = {
  hp: 590, hpperlevel: 104,
  mp: 418, mpperlevel: 25,
  armor: 21, armorperlevel: 4.2,
  spellblock: 30, spellblockperlevel: 1.3,
  attackdamage: 53, attackdamageperlevel: 0,
  attackspeed: 0.668, attackspeedperlevel: 2.2,
  hpregen: 2.5, hpregenperlevel: 0.6,
  movespeed: 330, attackrange: 550,
}

describe('growthMultiplier', () => {
  it('1. seviyede 0 döner', () => {
    expect(growthMultiplier(1)).toBe(0)
  })
  it('18. seviyede tam 17 döner', () => {
    expect(growthMultiplier(18)).toBeCloseTo(17, 10)
  })
})

describe('statAtLevel', () => {
  it('1. seviyede temel değeri verir', () => {
    expect(statAtLevel(590, 104, 1)).toBe(590)
  })
  it('18. seviyede temel + 17 * seviyeBaşı verir', () => {
    expect(statAtLevel(590, 104, 18)).toBeCloseTo(590 + 17 * 104, 6)
  })
  it('ara seviyede doğrusal hesaptan farklıdır (Riot formülü)', () => {
    // 2. seviyede carpan 0.72
    expect(statAtLevel(590, 104, 2)).toBeCloseTo(590 + 104 * 0.72, 6)
  })
})

describe('attackSpeedAtLevel', () => {
  it('seviye başı artışı yüzde olarak uygular', () => {
    expect(attackSpeedAtLevel(0.668, 2.2, 18)).toBeCloseTo(0.668 * (1 + 0.022 * 17), 6)
  })
})

describe('statsAtLevel', () => {
  it('hareket hızı ve menzil seviyeyle değişmez', () => {
    const level1 = statsAtLevel(ahriStats, 1)
    const level18 = statsAtLevel(ahriStats, 18)
    expect(level18.movespeed).toBe(level1.movespeed)
    expect(level18.attackrange).toBe(level1.attackrange)
    expect(level18.hp).toBeGreaterThan(level1.hp)
  })
})

describe('clampLevel', () => {
  it('geçersiz değerleri 1-18 aralığına çeker', () => {
    expect(clampLevel('abc')).toBe(1)
    expect(clampLevel('0')).toBe(1)
    expect(clampLevel('25')).toBe(18)
    expect(clampLevel('7')).toBe(7)
  })
})

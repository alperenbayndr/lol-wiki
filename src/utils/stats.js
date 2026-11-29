// seviyeye gore stat hesaplama riot duz artirmiyor formul su
// stat = temel + artis * (seviye - 1) * (0.7025 + 0.0175 * (seviye - 1))

export function growthMultiplier(level) {
  return (level - 1) * (0.7025 + 0.0175 * (level - 1))
}

export function statAtLevel(base, perLevel, level) {
  return base + perLevel * growthMultiplier(level)
}

// saldiri hizi artisi yuzde olarak geliyor
export function attackSpeedAtLevel(base, perLevelPercent, level) {
  return base * (1 + (perLevelPercent / 100) * growthMultiplier(level))
}

// ekranda gosterilen statlar
export const STATS = [
  { key: 'hp', label: 'Can', decimals: 0 },
  { key: 'mp', label: 'Mana', decimals: 0 },
  { key: 'attackdamage', label: 'Saldırı Gücü', decimals: 0 },
  { key: 'attackspeed', label: 'Saldırı Hızı', decimals: 3 },
  { key: 'armor', label: 'Zırh', decimals: 1 },
  { key: 'spellblock', label: 'Büyü Direnci', decimals: 1 },
  { key: 'hpregen', label: 'Can Yenilenmesi', decimals: 1 },
  { key: 'movespeed', label: 'Hareket Hızı', decimals: 0 },
  { key: 'attackrange', label: 'Saldırı Menzili', decimals: 0 },
]

export function statsAtLevel(stats, level) {
  return {
    hp: statAtLevel(stats.hp, stats.hpperlevel, level),
    mp: statAtLevel(stats.mp, stats.mpperlevel, level),
    attackdamage: statAtLevel(stats.attackdamage, stats.attackdamageperlevel, level),
    attackspeed: attackSpeedAtLevel(stats.attackspeed, stats.attackspeedperlevel, level),
    armor: statAtLevel(stats.armor, stats.armorperlevel, level),
    spellblock: statAtLevel(stats.spellblock, stats.spellblockperlevel, level),
    hpregen: statAtLevel(stats.hpregen, stats.hpregenperlevel, level),
    movespeed: stats.movespeed, // seviyeyle değişmiyor
    attackrange: stats.attackrange, // seviyeyle değişmiyor
  }
}

export function formatStat(value, decimals) {
  return Number(value.toFixed(decimals)).toLocaleString('tr-TR')
}

// url den gelen seviye 1 ile 18 arasinda kalsin
export function clampLevel(value) {
  const level = parseInt(value)
  if (isNaN(level)) return 1
  return Math.min(18, Math.max(1, level))
}

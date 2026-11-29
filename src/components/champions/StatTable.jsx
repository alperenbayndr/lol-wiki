import { useState } from 'react'
import { STATS, statsAtLevel, formatStat } from '../../utils/stats.js'
import LevelSlider from './LevelSlider.jsx'

// stat tablosu seviye degisince degerler yeniden hesaplaniyor
export default function StatTable({ stats, resourceName }) {
  const [level, setLevel] = useState(1)
  const values = statsAtLevel(stats, level)

  // manasi olmayanlarda mana satiri cikmasin
  const visibleStats = STATS.filter((stat) => stat.key !== 'mp' || stats.mp > 0)

  return (
    <div>
      <LevelSlider level={level} onChange={setLevel} />
      <table className="mt-4 w-full max-w-lg">
        <tbody>
          {visibleStats.map((stat) => (
            <tr key={stat.key} className="border-b border-gold-500/20">
              <td className="py-1.5 text-gold-100/70">{stat.key === 'mp' ? resourceName : stat.label}</td>
              <td className="py-1.5 text-right font-semibold">{formatStat(values[stat.key], stat.decimals)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

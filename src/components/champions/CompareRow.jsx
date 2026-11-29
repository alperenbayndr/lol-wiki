import { formatStat } from '../../utils/stats.js'

// karsilastirma satiri buyuk olan yesil oluyor
export default function CompareRow({ label, left, right, decimals = 0 }) {
  const leftClass = left > right ? 'font-bold text-green-400' : 'text-gold-100/70'
  const rightClass = right > left ? 'font-bold text-green-400' : 'text-gold-100/70'

  return (
    <tr className="border-b border-gold-500/20">
      <td className={`py-2 text-left ${leftClass}`}>{formatStat(left, decimals)}</td>
      <td className="py-2 text-center text-sm text-gold-300">{label}</td>
      <td className={`py-2 text-right ${rightClass}`}>{formatStat(right, decimals)}</td>
    </tr>
  )
}

// 10 uzerinden puanlari cubuk olarak gosteriyor
export default function RatingBar({ label, value, color }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span>{value}/10</span>
      </div>
      <div className="mt-1 h-2 rounded bg-dark-700">
        <div className={`h-2 rounded ${color}`} style={{ width: `${value * 10}%` }} />
      </div>
    </div>
  )
}

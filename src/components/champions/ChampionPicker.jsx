export default function ChampionPicker({ label, champions, value, onChange }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-gold-300">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded border border-gold-500 bg-dark-900 px-3 py-2 text-gold-100"
      >
        <option value="">Şampiyon seç</option>
        {champions.map((champion) => (
          <option key={champion.id} value={champion.id}>
            {champion.name}
          </option>
        ))}
      </select>
    </label>
  )
}

export default function LevelSlider({ level, onChange }) {
  return (
    <label className="flex items-center gap-3">
      <span className="font-semibold text-gold-300">Seviye: {level}</span>
      <input
        type="range"
        min="1"
        max="18"
        value={level}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-48 accent-gold-400 sm:w-64"
      />
    </label>
  )
}

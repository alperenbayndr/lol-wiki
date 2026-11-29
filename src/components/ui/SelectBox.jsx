export default function SelectBox({ label, options, value, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="font-semibold text-gold-300">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded border border-gold-500 bg-dark-900 px-3 py-2 text-gold-100"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

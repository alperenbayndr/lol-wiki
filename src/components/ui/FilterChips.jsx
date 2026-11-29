// filtre butonlari secili olana tekrar basinca filtre kalkiyor
export default function FilterChips({ label, options, value, onChange }) {
  function buttonClass(active) {
    return active
      ? 'rounded-full border border-gold-400 bg-gold-400 px-3 py-1 text-sm text-dark-950'
      : 'rounded-full border border-gold-500 px-3 py-1 text-sm text-gold-100/80 hover:border-gold-300'
  }

  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-gold-300">{label}</p>
      <div className="flex flex-wrap gap-2">
        <button className={buttonClass(value === '')} onClick={() => onChange('')}>
          Tümü
        </button>
        {options.map((option) => (
          <button
            key={option.value}
            className={buttonClass(value === option.value)}
            onClick={() => onChange(value === option.value ? '' : option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

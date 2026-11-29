export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded border border-gold-500 bg-dark-900 px-4 py-2 text-gold-100 placeholder:text-gold-100/40 focus:border-blue-400 focus:outline-none"
    />
  )
}

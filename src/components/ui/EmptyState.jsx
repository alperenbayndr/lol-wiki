// sonuc bulunamazsa cikan mesaj
export default function EmptyState({ message, onReset }) {
  return (
    <div className="rounded border border-dashed border-gold-500 py-12 text-center">
      <p className="text-gold-100/70">{message}</p>
      {onReset && (
        <button onClick={onReset} className="mt-3 text-blue-400 hover:underline">
          Filtreleri temizle
        </button>
      )}
    </div>
  )
}

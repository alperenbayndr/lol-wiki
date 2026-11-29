export default function LoadMoreButton({ shown, total, onClick }) {
  return (
    <div className="mt-8 text-center">
      <p className="text-sm text-gold-100/60">
        {total} sonuçtan {shown} tanesi gösteriliyor
      </p>
      {shown < total && (
        <button
          onClick={onClick}
          className="mt-3 rounded border border-gold-400 px-6 py-2 font-semibold text-gold-300 hover:bg-gold-400 hover:text-dark-950"
        >
          Daha fazla yükle
        </button>
      )}
    </div>
  )
}

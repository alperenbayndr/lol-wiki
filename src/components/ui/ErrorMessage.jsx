// veri gelmezse cikan hata kutusu
export default function ErrorMessage({ error, onRetry }) {
  return (
    <div className="mx-auto my-10 max-w-lg rounded border border-red-400 bg-dark-800 p-6 text-center">
      <p className="text-xl font-bold text-red-400">Veri yüklenemedi</p>
      <p className="mt-2 text-gold-100/70">{error.message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-4 rounded border border-blue-400 px-4 py-2 text-blue-300 hover:bg-blue-400/10">
          Tekrar dene
        </button>
      )}
    </div>
  )
}

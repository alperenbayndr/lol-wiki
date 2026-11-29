import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-bold text-gold-400">404</p>
      <h1 className="mt-4 text-2xl font-bold">Sayfa bulunamadı</h1>
      <Link to="/" className="mt-6 inline-block text-blue-400 hover:underline">
        Ana sayfaya dön
      </Link>
    </div>
  )
}

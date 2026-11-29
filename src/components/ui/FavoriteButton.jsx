import { useFavorites } from '../../context/FavoritesContext.jsx'

export default function FavoriteButton({ championId, showText = false }) {
  const { favorites, toggleFavorite } = useFavorites()
  const isFavorite = favorites.includes(championId)

  function handleClick(e) {
    // buton linkin icinde oldugu icin tiklayinca detaya gitmesin diye
    e.preventDefault()
    toggleFavorite(championId)
  }

  return (
    <button
      onClick={handleClick}
      title={isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
      className={`rounded border px-2 py-1 ${
        isFavorite ? 'border-gold-400 bg-gold-400 text-dark-950' : 'border-gold-500 bg-dark-950/80 text-gold-300'
      }`}
    >
      {isFavorite ? '★' : '☆'}
      {showText && (isFavorite ? ' Favorilerde' : ' Favorilere ekle')}
    </button>
  )
}

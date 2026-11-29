import { createContext, useContext, useEffect, useState } from 'react'

// favoriler bircok yerde lazim oldugu icin context kullandim localstorage a kaydediliyor

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites')) || [])

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(championId) {
    if (favorites.includes(championId)) {
      setFavorites(favorites.filter((id) => id !== championId))
    } else {
      setFavorites([...favorites, championId])
    }
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}

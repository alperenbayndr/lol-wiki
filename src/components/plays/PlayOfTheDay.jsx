import { useState } from 'react'
import { Link } from 'react-router'
import { images } from '../../services/api.js'
import { pickOfTheDay } from '../../utils/champions.js'
import myPlays from '../../data/myPlays.js'

// gunun playi her gun benim videolarimdan biri cikiyor butona basinca baska biri aciliyor
export default function PlayOfTheDay({ champions, version }) {
  const [play, setPlay] = useState(pickOfTheDay(myPlays))

  if (!play) return null

  const champion = champions.find((c) => c.id === play.championId)

  function showRandomPlay() {
    // ayni video tekrar gelmesin diye
    const others = myPlays.filter((p) => p.video !== play.video)
    setPlay(others[Math.floor(Math.random() * others.length)])
  }

  return (
    <div className="rounded border border-gold-500/40 bg-dark-800 p-5">
      <div className="mb-4 flex items-center gap-3">
        {champion && (
          <Link to={`/champions/${champion.id}`}>
            <img src={images.championIcon(version, champion.image.full)} alt={champion.name} className="h-12 w-12 rounded" />
          </Link>
        )}
        <div>
          <p className="text-xl font-bold">{champion ? champion.name : 'Play'}</p>
          {champion && <p className="text-sm text-blue-300">{champion.title}</p>}
        </div>
      </div>

      {/* key video degisince yeni videoyu yuklemesi icin */}
      <video key={play.video} src={play.video} poster={play.poster} controls className="w-full rounded" />

      {myPlays.length > 1 && (
        <button
          onClick={showRandomPlay}
          className="mt-4 rounded border border-blue-400 px-4 py-2 text-blue-300 hover:bg-blue-400/10"
        >
          Başka bir play izle
        </button>
      )}
    </div>
  )
}

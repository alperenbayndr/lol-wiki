import { Link } from 'react-router'
import { images } from '../../services/api.js'

// run agaci karti ilk satirdaki ana runleri de gosteriyor
export default function RuneTreeCard({ tree }) {
  const keystones = tree.slots[0].runes

  return (
    <Link to={`/runes/${tree.id}`} className="block rounded border border-gold-500/40 bg-dark-800 p-5 hover:border-gold-300">
      <div className="flex items-center gap-3">
        <img src={images.rune(tree.icon)} alt="" className="h-10 w-10" />
        <h2 className="text-2xl font-bold">{tree.name}</h2>
      </div>
      <p className="mt-4 text-sm font-semibold text-gold-300">Ana rünler</p>
      <ul className="mt-2 flex flex-wrap gap-3">
        {keystones.map((rune) => (
          <li key={rune.id} className="flex items-center gap-2 text-sm">
            <img src={images.rune(rune.icon)} alt="" className="h-8 w-8" />
            {rune.name}
          </li>
        ))}
      </ul>
    </Link>
  )
}

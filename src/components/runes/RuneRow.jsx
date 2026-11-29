import { images } from '../../services/api.js'
import { stripTags } from '../../utils/text.js'

// run agacindaki bir satir
export default function RuneRow({ title, runes }) {
  return (
    <section>
      <h3 className="font-semibold text-gold-300">{title}</h3>
      <ul className="mt-2 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {runes.map((rune) => (
          <li key={rune.id} className="flex gap-3 rounded border border-gold-500/30 bg-dark-800 p-3">
            <img src={images.rune(rune.icon)} alt="" className="h-12 w-12" />
            <div>
              <p className="font-semibold">{rune.name}</p>
              <p className="mt-1 text-sm text-gold-100/75">{stripTags(rune.shortDesc)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

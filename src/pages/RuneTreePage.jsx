import { Link, useParams } from 'react-router'
import { getRuneTrees, images } from '../services/api.js'
import useFetch from '../hooks/useFetch.js'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import Loading from '../components/ui/Loading.jsx'
import RuneRow from '../components/runes/RuneRow.jsx'

const ROW_TITLES = ['Ana rün', '1. satır', '2. satır', '3. satır']

export default function RuneTreePage() {
  const { treeId } = useParams()
  const { data, loading, error, retry } = useFetch(getRuneTrees)

  if (loading) return <Loading />
  if (error) return <ErrorMessage error={error} onRetry={retry} />

  // url deki id string api deki sayi o yuzden string yapiyorum
  const tree = data.trees.find((t) => String(t.id) === treeId)

  if (!tree) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p>Rün ağacı bulunamadı.</p>
        <Link to="/runes" className="text-blue-400 hover:underline">Rünlere dön</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link to="/runes" className="text-gold-100/70 hover:text-gold-100">
        ← Rünler
      </Link>

      <div className="mt-4 flex items-center gap-4">
        <img src={images.rune(tree.icon)} alt="" className="h-14 w-14" />
        <h1 className="text-4xl font-bold text-gold-300">{tree.name}</h1>
      </div>

      <div className="mt-8 space-y-8">
        {tree.slots.map((slot, index) => (
          <RuneRow key={index} title={ROW_TITLES[index]} runes={slot.runes} />
        ))}
      </div>

      <p className="mt-10 font-semibold text-gold-300">Diğer ağaçlar</p>
      <div className="mt-3 flex flex-wrap gap-3">
        {data.trees
          .filter((other) => other.id !== tree.id)
          .map((other) => (
            <Link key={other.id} to={`/runes/${other.id}`} className="flex items-center gap-2 rounded border border-gold-500/40 bg-dark-800 px-3 py-2 hover:border-gold-300">
              <img src={images.rune(other.icon)} alt="" className="h-6 w-6" />
              {other.name}
            </Link>
          ))}
      </div>
    </div>
  )
}

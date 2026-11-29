import { Routes, Route } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import ChampionsPage from './pages/ChampionsPage.jsx'
import ChampionDetailPage from './pages/ChampionDetailPage.jsx'
import ItemsPage from './pages/ItemsPage.jsx'
import ItemDetailPage from './pages/ItemDetailPage.jsx'
import RunesPage from './pages/RunesPage.jsx'
import RuneTreePage from './pages/RuneTreePage.jsx'
import ComparePage from './pages/ComparePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// tum sayfalar burda id olanlar useParams ile okunuyor
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="champions" element={<ChampionsPage />} />
        <Route path="champions/:id" element={<ChampionDetailPage />} />
        <Route path="items" element={<ItemsPage />} />
        <Route path="items/:id" element={<ItemDetailPage />} />
        <Route path="runes" element={<RunesPage />} />
        <Route path="runes/:treeId" element={<RuneTreePage />} />
        <Route path="compare" element={<ComparePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

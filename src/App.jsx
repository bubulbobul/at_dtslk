import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Accueil from './pages/Accueil'
import Formations from './pages/Formations'
import FormationDetail from './pages/FormationDetail'
import Resultats from './pages/Resultats'
import Financement from './pages/Financement'
import Accessibilite from './pages/Accessibilite'
import Contact from './pages/Contact'
import Reclamations from './pages/Reclamations'
import CGV from './pages/CGV'
import MentionsLegales from './pages/MentionsLegales'
import Confidentialite from './pages/Confidentialite'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Accueil />} />
          <Route path="/formations" element={<Formations />} />
          <Route path="/formations/:slug" element={<FormationDetail />} />
          <Route path="/resultats" element={<Resultats />} />
          <Route path="/financement" element={<Financement />} />
          <Route path="/accessibilite" element={<Accessibilite />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/reclamations" element={<Reclamations />} />
          <Route path="/cgv" element={<CGV />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

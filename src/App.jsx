import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import MenuPage from './pages/MenuPage.jsx'
import VisitPage from './pages/VisitPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/visit" element={<VisitPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}

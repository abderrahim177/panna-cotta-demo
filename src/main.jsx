import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import SiteBackdrop from './components/background/SiteBackdrop.jsx'
import SiteHeader from './components/layout/SiteHeader.jsx'
import SiteFooter from './components/layout/SiteFooter.jsx'
import OrderBar from './components/layout/OrderBar.jsx'
import ScrollToTop from './components/layout/ScrollToTop.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <SiteBackdrop />
      <ScrollToTop />
      <a
        className="absolute start-gutter -top-16 z-[60] bg-gold px-4 py-2 font-semibold text-ink focus:top-3"
        href="#main"
      >
        دوز للمحتوى
      </a>
      <SiteHeader />
      <main id="main">
        <App />
      </main>
      <SiteFooter />
      <OrderBar />
    </HashRouter>
  </StrictMode>
)

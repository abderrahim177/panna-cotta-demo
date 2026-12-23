import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import SiteHeader from './components/layout/SiteHeader.jsx'
import SiteFooter from './components/layout/SiteFooter.jsx'
import OrderBar from './components/layout/OrderBar.jsx'
import ScrollToTop from './components/layout/ScrollToTop.jsx'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <ScrollToTop />
      <a className="skip-link" href="#main">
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

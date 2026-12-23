import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Brand from './Brand.jsx'
import NavList from './NavList.jsx'
import MenuButton from './MenuButton.jsx'
import MobileMenu from './MobileMenu.jsx'
import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import { whatsappLink } from '../../data/business.js'

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="site-header">
      <div className="site-header__inner wrap">
        <Brand />
        <NavList />
        <a
          className="btn btn--gold header__cta"
          href={whatsappLink('السلام، بغيت نعرف على المينو')}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon className="btn__icon" />
          طلب فواتساب
        </a>
        <MenuButton open={open} onToggle={() => setOpen((value) => !value)} />
      </div>
      <MobileMenu open={open} onNavigate={() => setOpen(false)} />
    </header>
  )
}

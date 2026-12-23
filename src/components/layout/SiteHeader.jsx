import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Brand from './Brand.jsx'
import NavList from './NavList.jsx'
import MenuButton from './MenuButton.jsx'
import MobileMenu from './MobileMenu.jsx'
import Button, { buttonIcon } from '../ui/Button.jsx'
import WhatsAppIcon from '../ui/icons/WhatsAppIcon.jsx'
import { whatsappLink } from '../../data/business.js'

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/92 backdrop-blur-[10px]">
      <div className="mx-auto flex min-h-18 w-full max-w-wrap items-center justify-between gap-6 px-gutter">
        <Brand />
        <NavList />
        <Button
          className="max-nav:hidden"
          href={whatsappLink('السلام، بغيت نعرف على المينو')}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon className={buttonIcon} />
          طلب فواتساب
        </Button>
        <MenuButton open={open} onToggle={() => setOpen((value) => !value)} />
      </div>
      <MobileMenu open={open} onNavigate={() => setOpen(false)} />
    </header>
  )
}

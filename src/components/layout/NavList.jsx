import { NavLink } from 'react-router-dom'
import { nav } from '../../data/nav.js'

const link =
  "relative py-2 text-small tracking-[0.02em] text-cream-soft transition-colors duration-[250ms] ease-soft after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 after:ease-soft after:content-[''] hover:text-cream hover:after:scale-x-100"
const linkActive = 'text-gold-light after:scale-x-100'

export default function NavList() {
  return (
    <nav className="hidden gap-8 nav:flex" aria-label="أقسام الموقع">
      {nav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) => (isActive ? `${link} ${linkActive}` : link)}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

import { NavLink } from 'react-router-dom'
import { nav } from '../../data/nav.js'

export default function NavList() {
  return (
    <nav className="nav" aria-label="أقسام الموقع">
      {nav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            isActive ? 'nav__link nav__link--active' : 'nav__link'
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

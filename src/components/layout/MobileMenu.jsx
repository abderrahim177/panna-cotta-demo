import { NavLink } from 'react-router-dom'
import { nav } from '../../data/nav.js'

export default function MobileMenu({ open, onNavigate }) {
  if (!open) return null

  return (
    <div className="mobile-menu" id="mobile-menu">
      <ul className="mobile-menu__list wrap">
        {nav.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className="mobile-menu__link"
              onClick={onNavigate}
            >
              {item.label}
              <small>{item.index}</small>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

import { NavLink } from 'react-router-dom'
import { nav } from '../../data/nav.js'

export default function MobileMenu({ open, onNavigate }) {
  if (!open) return null

  return (
    <div className="border-b border-line bg-ink-raise nav:hidden" id="mobile-menu">
      <ul className="mx-auto grid w-full max-w-wrap px-gutter py-4 pb-6">
        {nav.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className="flex items-baseline justify-between border-b border-line py-4 font-display text-2xl"
              onClick={onNavigate}
            >
              {item.label}
              <small className="font-body text-label tracking-[0.2em] text-gold">
                {item.index}
              </small>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

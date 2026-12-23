import { Link } from 'react-router-dom'
import { business } from '../../data/business.js'

export default function Brand({ asLink = true, markClassName = 'text-brand' }) {
  const inner = (
    <>
      <span
        className={`ltr whitespace-nowrap font-display italic font-bold leading-none tracking-[0.01em] text-gold ${markClassName}`}
      >
        {business.name}
      </span>
      <span className="text-label uppercase tracking-[0.22em] text-cream-soft">
        {business.city}
      </span>
    </>
  )

  if (!asLink) return <div className="flex items-baseline gap-3">{inner}</div>

  return (
    <Link
      className="flex items-baseline gap-3"
      to="/"
      aria-label={`${business.name} — الصفحة الرئيسية`}
    >
      {inner}
    </Link>
  )
}

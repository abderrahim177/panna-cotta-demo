import { Link } from 'react-router-dom'
import { business } from '../../data/business.js'

export default function Brand({ asLink = true }) {
  const inner = (
    <>
      <span className="brand__mark ltr">{business.name}</span>
      <span className="brand__sub">{business.city}</span>
    </>
  )

  if (!asLink) return <div className="brand">{inner}</div>

  return (
    <Link className="brand" to="/" aria-label={`${business.name} — الصفحة الرئيسية`}>
      {inner}
    </Link>
  )
}

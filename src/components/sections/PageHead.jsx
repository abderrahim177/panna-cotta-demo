import Eyebrow from '../ui/Eyebrow.jsx'

export default function PageHead({ eyebrow, title, lead }) {
  return (
    <section className="page-head">
      <div className="wrap">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="page-head__title">{title}</h1>
        <p className="page-head__lead">{lead}</p>
      </div>
    </section>
  )
}

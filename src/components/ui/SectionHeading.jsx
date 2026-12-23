import Eyebrow from './Eyebrow.jsx'

export default function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="section__head">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="section__title">{title}</h2>
      {note ? <p className="section__note">{note}</p> : null}
    </div>
  )
}

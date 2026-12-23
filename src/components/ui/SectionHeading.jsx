import Eyebrow from './Eyebrow.jsx'

export default function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="max-w-[42rem]">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="my-4 text-h2">{title}</h2>
      {note ? <p className="max-w-measure text-lead text-cream-soft">{note}</p> : null}
    </div>
  )
}

import Eyebrow from '../ui/Eyebrow.jsx'

export default function PageHead({ eyebrow, title, lead }) {
  return (
    <section className="border-b border-line bg-ink bg-page-glow pt-[clamp(3rem,7vw,5.5rem)] pb-[clamp(2.5rem,5vw,4rem)]">
      <div className="mx-auto w-full max-w-wrap px-gutter">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="my-4 text-h1">{title}</h1>
        <p className="max-w-measure text-lead text-cream-soft">{lead}</p>
      </div>
    </section>
  )
}

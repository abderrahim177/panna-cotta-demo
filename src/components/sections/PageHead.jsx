import Eyebrow from '../ui/Eyebrow.jsx'
import BackgroundField from '../background/BackgroundField.jsx'

export default function PageHead({ eyebrow, title, lead }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-ink pt-[clamp(3rem,7vw,5.5rem)] pb-[clamp(2.5rem,5vw,4rem)]">
      <BackgroundField variant="page" />
      <div className="relative z-10 mx-auto w-full max-w-wrap px-gutter">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="my-4 text-h1">{title}</h1>
        <p className="max-w-measure text-lead text-cream-soft">{lead}</p>
      </div>
    </section>
  )
}

export default function Feature({ icon, title, text }) {
  return (
    <article className="grid gap-3">
      {icon}
      <h3 className="font-body text-body font-semibold">{title}</h3>
      <p className="max-w-[22rem] text-small text-cream-soft">{text}</p>
    </article>
  )
}

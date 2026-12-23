export default function InfoRow({ label, children }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-4 text-small last:border-b-0 last:pb-0">
      <span className="shrink-0 tracking-[0.04em] text-cream-soft">{label}</span>
      <span className="text-end text-cream [&_a]:border-b [&_a]:border-gold-line [&_a:hover]:text-gold-light">
        {children}
      </span>
    </div>
  )
}

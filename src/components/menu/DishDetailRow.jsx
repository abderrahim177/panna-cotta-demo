export default function DishDetailRow({ label, value, accent = false }) {
  return (
    <div className="flex items-baseline gap-3 border-t border-line py-3 first:border-t-0">
      <dt className="flex-none text-small text-cream-soft">{label}</dt>
      <span
        className="flex-1 -translate-y-[0.3em] border-b border-dotted border-line-strong"
        aria-hidden="true"
      />
      <dd className={`flex-none text-small ${accent ? 'text-gold' : 'text-cream'}`}>{value}</dd>
    </div>
  )
}

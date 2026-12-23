export default function Dish({ name }) {
  return (
    <li className="group flex items-baseline gap-3 border-t border-line py-3 first:border-t-0">
      <span className="text-body text-cream">{name}</span>
      <span
        className="flex-1 -translate-y-[0.3em] border-b border-dotted border-line-strong"
        aria-hidden="true"
      />
      <span className="flex-none text-label tracking-[0.08em] whitespace-nowrap text-gold group-hover:text-gold-light">
        اسأل عن الثمن
      </span>
    </li>
  )
}

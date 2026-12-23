export default function Dish({ item, onSelect }) {
  return (
    <li className="border-t border-line first:border-t-0">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => onSelect(item, event.currentTarget)}
        className="group flex w-full items-baseline gap-3 py-3 text-start"
      >
        <span className="text-body text-cream">{item.name}</span>
        <span
          className="flex-1 -translate-y-[0.3em] border-b border-dotted border-line-strong"
          aria-hidden="true"
        />
        <span className="flex-none text-label tracking-[0.08em] whitespace-nowrap text-gold group-hover:text-gold-light">
          اسأل عن الثمن
        </span>
      </button>
    </li>
  )
}

import Dish from './Dish.jsx'
import useReveal from '../../hooks/useReveal.js'

export default function MenuColumn({ title, note, items, onSelect, delay = 0 }) {
  const ref = useReveal(delay)

  return (
    <article ref={ref} className="border-t border-gold-line pt-4">
      <h3 className="mb-4 font-display text-h3 text-cream">{title}</h3>
      {note ? <p className="mb-4 text-small text-cream-soft">{note}</p> : null}
      <ul>
        {items.map((item) => (
          <Dish
            key={item.id}
            item={item}
            onSelect={(dish, trigger) => onSelect({ ...dish, category: title }, trigger)}
          />
        ))}
      </ul>
    </article>
  )
}

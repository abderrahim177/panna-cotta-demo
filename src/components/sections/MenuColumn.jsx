import Dish from './Dish.jsx'

export default function MenuColumn({ title, note, items }) {
  return (
    <article className="menu-col">
      <h3 className="menu-col__title">{title}</h3>
      {note ? <p className="menu-col__note">{note}</p> : null}
      <ul>
        {items.map((item) => (
          <Dish key={item} name={item} />
        ))}
      </ul>
    </article>
  )
}

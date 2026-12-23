export default function Dish({ name }) {
  return (
    <li className="dish">
      <span className="dish__name">{name}</span>
      <span className="dish__leader" aria-hidden="true" />
      <span className="dish__ask">اسأل عن الثمن</span>
    </li>
  )
}

export default function Feature({ icon, title, text }) {
  return (
    <article className="feature">
      {icon}
      <h3 className="feature__title">{title}</h3>
      <p className="feature__text">{text}</p>
    </article>
  )
}

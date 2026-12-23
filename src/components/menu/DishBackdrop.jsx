export default function DishBackdrop({ visible, onClick }) {
  return (
    <div
      aria-hidden="true"
      onClick={onClick}
      className={`absolute inset-0 bg-ink/75 backdrop-blur-[6px] transition-opacity duration-[250ms] ease-soft ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    />
  )
}

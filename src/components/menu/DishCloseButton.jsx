export default function DishCloseButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="سد النافذة"
      className="absolute end-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-xs border border-line text-cream-soft transition-colors duration-[250ms] ease-soft hover:border-gold hover:text-gold-light"
    >
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  )
}

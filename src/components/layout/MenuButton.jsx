export default function MenuButton({ open, onToggle }) {
  const bar = 'block h-px w-[22px] bg-cream'

  return (
    <button
      type="button"
      className="inline-flex flex-col gap-[5px] px-2 py-3 nav:hidden"
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'سد القائمة' : 'فتح القائمة'}
      onClick={onToggle}
    >
      <span
        className={`${bar} transition-transform duration-300 ease-soft ${open ? 'translate-y-[6px] rotate-45' : ''}`}
      />
      <span className={`${bar} transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
      <span
        className={`${bar} transition-transform duration-300 ease-soft ${open ? '-translate-y-[6px] -rotate-45' : ''}`}
      />
    </button>
  )
}

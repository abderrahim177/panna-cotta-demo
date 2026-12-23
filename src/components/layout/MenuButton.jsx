export default function MenuButton({ open, onToggle }) {
  return (
    <button
      type="button"
      className="menu-btn"
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'سد القائمة' : 'فتح القائمة'}
      onClick={onToggle}
    >
      <span />
      <span />
      <span />
    </button>
  )
}

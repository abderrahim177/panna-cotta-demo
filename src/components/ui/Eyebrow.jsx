export default function Eyebrow({ children }) {
  return (
    <p className="flex items-center gap-3 text-label uppercase tracking-[0.24em] text-gold before:h-px before:w-8 before:bg-gold-line before:content-['']">
      {children}
    </p>
  )
}

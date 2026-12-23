import { Link } from 'react-router-dom'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xs border px-6 py-3 text-small font-semibold tracking-[0.02em] transition-[background-color,color,border-color,transform] duration-[250ms] ease-soft'

const variants = {
  gold: 'border-transparent bg-gold text-[#17130a] hover:-translate-y-px hover:bg-gold-light',
  ghost: 'border-line-strong text-cream hover:border-gold hover:text-gold-light',
}

export const buttonIcon = 'h-[1.05em] w-[1.05em] flex-none'

export default function Button({
  variant = 'gold',
  to,
  href,
  className = '',
  children,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${className}`.trim()

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <a className={classes} href={href} {...rest}>
      {children}
    </a>
  )
}

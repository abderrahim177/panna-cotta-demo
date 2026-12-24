import useReveal from '../../hooks/useReveal.js'

/**
 * One block that rises and fades in the first time it reaches the viewport.
 * `as` picks the element, so the wrapper never adds a box the layout did not ask for.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className, children, ...rest }) {
  const ref = useReveal(delay)

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}

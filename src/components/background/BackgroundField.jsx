import { useEffect, useRef, useState } from 'react'
import AuroraGlow from './AuroraGlow.jsx'
import BlobCluster from './BlobCluster.jsx'
import WaveBands from './WaveBands.jsx'

/**
 * The ambient backdrop behind a section: soft gold light, organic glass blobs
 * and a slow wave band, all in the house palette (ink, gold, cream).
 *
 * It sits at z-0 so the section content stays on top of it, and it holds still
 * for anyone who asks for reduced motion or while the section is offscreen.
 */
export default function BackgroundField({ variant = 'hero' }) {
  const field = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const node = field.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setActive(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: '15% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={field}
      aria-hidden="true"
      data-active={active ? 'true' : 'false'}
      className={`bd-field bd-field--${variant} pointer-events-none absolute inset-0 z-0 overflow-hidden`}
    >
      <AuroraGlow variant={variant} />
      <BlobCluster variant={variant} />
      <WaveBands variant={variant} />
      <div className="bd-grain absolute inset-0" />
      <div className="bd-vignette absolute inset-0" />
    </div>
  )
}

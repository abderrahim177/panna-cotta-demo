import { useLayoutEffect, useRef } from 'react'

/**
 * Scroll reveal, the safe way round: an element is only ever hidden after this
 * hook has confirmed it sits below the fold, so anything on screen at load, and
 * everything when JS, the observer or motion is unavailable, stays visible.
 *
 * One IntersectionObserver is shared by the whole page, and each element is
 * unobserved the moment it reveals. Nothing listens to scroll.
 */
let observer = null
const pending = new WeakMap()

function sharedObserver() {
  if (observer) return observer

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const reveal = pending.get(entry.target)
        if (reveal) reveal()
        pending.delete(entry.target)
        observer.unobserve(entry.target)
      }
    },
    // start a little before the block reaches the bottom edge, so the rise
    // finishes as it settles into the reading position
    { threshold: 0, rootMargin: '0px 0px -12% 0px' },
  )

  return observer
}

function motionIsReduced() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export default function useReveal(delay = 0) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (typeof IntersectionObserver === 'undefined' || motionIsReduced()) return undefined

    // above the fold, or already scrolled past: never hide it
    const { top } = node.getBoundingClientRect()
    if (top < window.innerHeight * 0.9) return undefined

    node.dataset.reveal = 'pending'
    if (delay > 0) node.style.setProperty('--reveal-delay', `${delay}ms`)

    const io = sharedObserver()
    pending.set(node, () => {
      node.dataset.reveal = 'in'
    })
    io.observe(node)

    return () => {
      io.unobserve(node)
      pending.delete(node)
      delete node.dataset.reveal
    }
  }, [delay])

  return ref
}

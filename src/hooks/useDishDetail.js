import { useCallback, useRef, useState } from 'react'

export default function useDishDetail() {
  const [dish, setDish] = useState(null)
  const triggerRef = useRef(null)

  const open = useCallback((nextDish, trigger) => {
    triggerRef.current = trigger ?? document.activeElement
    setDish(nextDish)
  }, [])

  const close = useCallback(() => {
    setDish(null)
    const trigger = triggerRef.current
    triggerRef.current = null
    if (trigger && typeof trigger.focus === 'function') {
      trigger.focus({ preventScroll: true })
    }
  }, [])

  return { dish, open, close }
}

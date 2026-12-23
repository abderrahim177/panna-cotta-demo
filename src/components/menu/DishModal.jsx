import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import DishBackdrop from './DishBackdrop.jsx'
import DishCard from './DishCard.jsx'

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

const EXIT_MS = 220

export default function DishModal({ dish, onClose }) {
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const cardRef = useRef(null)
  const closeTimer = useRef(null)
  const closingRef = useRef(false)
  const titleId = useId()
  const descId = useId()

  const requestClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true
    setLeaving(true)
    closeTimer.current = window.setTimeout(onClose, EXIT_MS)
  }, [onClose])

  useEffect(() => {
    if (!dish) return undefined
    closingRef.current = false
    setLeaving(false)
    setVisible(false)
    const frame = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(frame)
  }, [dish])

  useEffect(() => {
    if (!dish) return undefined
    const node = cardRef.current
    if (node) node.focus({ preventScroll: true })
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }, [dish])

  useEffect(() => {
    if (!dish) return undefined
    const { body, documentElement } = document
    const gap = window.innerWidth - documentElement.clientWidth
    const side =
      getComputedStyle(documentElement).direction === 'rtl' ? 'paddingLeft' : 'paddingRight'
    const previous = {
      body: body.style.overflow,
      html: documentElement.style.overflow,
      padding: body.style[side],
    }

    body.style.overflow = 'hidden'
    documentElement.style.overflow = 'hidden'
    if (gap > 0) body.style[side] = `${gap}px`

    return () => {
      body.style.overflow = previous.body
      documentElement.style.overflow = previous.html
      body.style[side] = previous.padding
    }
  }, [dish])

  useEffect(() => {
    if (!dish) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
        return
      }
      if (event.key !== 'Tab') return

      const node = cardRef.current
      if (!node) return
      const items = Array.from(node.querySelectorAll(FOCUSABLE)).filter(
        (element) => element.getClientRects().length > 0
      )

      if (items.length === 0) {
        event.preventDefault()
        node.focus()
        return
      }

      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || active === node)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [dish, requestClose])

  if (!dish) return null

  const shown = visible && !leaving

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 phone:items-center phone:p-6">
      <DishBackdrop visible={shown} onClick={requestClose} />
      <DishCard
        dish={dish}
        visible={shown}
        titleId={titleId}
        descId={descId}
        dialogRef={cardRef}
        onClose={requestClose}
      />
    </div>,
    document.body
  )
}

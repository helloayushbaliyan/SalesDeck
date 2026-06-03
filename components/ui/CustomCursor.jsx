'use client'
import { useEffect, useState, useCallback } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

/**
 * CustomCursor — gold dot + ring that follow the mouse.
 * - Ring expands on interactive element hover with contextual text.
 * - Hidden on touch devices and when mouse leaves the window.
 * - Uses MutationObserver to pick up dynamically-added elements.
 */
export default function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  // Ring follows with smooth, laggy spring physics (lerp feel)
  const ringX = useSpring(cursorX, { damping: 28, stiffness: 200 })
  const ringY = useSpring(cursorY, { damping: 28, stiffness: 200 })

  const [isHovering, setIsHovering] = useState(false)
  const [hoverText, setHoverText] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  // Detect touch device — don't show custom cursor
  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)')
    setIsTouch(mq.matches)
    const handler = (e) => setIsTouch(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const attachListeners = useCallback(
    (el) => {
      if (el._cursorAttached) return
      el._cursorAttached = true
      el.addEventListener('mouseenter', () => {
        setIsHovering(true)
        setHoverText(el.dataset.cursor || 'EXPLORE')
      })
      el.addEventListener('mouseleave', () => {
        setIsHovering(false)
        setHoverText('')
      })
    },
    [],
  )

  useEffect(() => {
    if (isTouch) return

    const moveCursor = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const onLeave = () => setIsVisible(false)
    const onEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    // Attach to existing interactive elements
    const selector = 'button, a, [data-cursor]'
    document.querySelectorAll(selector).forEach(attachListeners)

    // Watch for dynamically-added elements
    const observer = new MutationObserver(() => {
      document.querySelectorAll(selector).forEach(attachListeners)
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      observer.disconnect()
    }
  }, [isTouch, isVisible, cursorX, cursorY, attachListeners])

  // Don't render on touch devices
  if (isTouch) return null

  return (
    <>
      {/* Dot — follows mouse coordinates exactly with no spring lag */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          opacity: isVisible && !isHovering ? 1 : 0,
          scale: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 bg-gold rounded-full pointer-events-none z-[9999]"
      />

      {/* Ring — trails with spring physics, scales GPU-smoothly on hover */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isHovering ? 1.6 : 1,
          opacity: isVisible ? 0.9 : 0,
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-10 h-10 -ml-5 -mt-5 border border-gold/60 rounded-full pointer-events-none z-[9998] flex items-center justify-center bg-transparent"
      >
        <AnimatePresence>
          {isHovering && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-gold font-stat text-[7px] tracking-[0.25em]"
            >
              {hoverText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}

'use client'
import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

/**
 * SmoothScroll — wraps the app in butter-smooth inertia scrolling via Lenis.
 * Lenis is the standard for premium scroll feel (used by Apple, Awwwards sites).
 */
export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.8, // reduced from 1.4 for a faster, snappier feel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.2, // slightly higher scroll sensitivity
    })
    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return <>{children}</>
}

'use client'
import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * ProgressBar — shows a thin gold line at the top of the viewport
 * that grows as the user scrolls through the page.
 */
export default function ProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gold origin-left z-[9999]"
    />
  )
}

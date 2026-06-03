'use client'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef } from 'react'

/**
 * StatCounter — animates a number from 0 to `value` when scrolled into view.
 * @param {number} value       — target number
 * @param {string} suffix      — text appended after number, e.g. "M+" or "+"
 * @param {string} prefix      — text prepended before number, e.g. "$"
 * @param {number} duration    — animation duration in seconds
 * @param {string} className   — extra classes on the wrapper span
 */
export default function StatCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 2,
  className = '',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString('en-US'))

  useEffect(() => {
    if (isInView) {
      animate(count, value, { duration, ease: 'easeOut' })
    }
  }, [isInView, count, value, duration])

  return (
    <span ref={ref} className={`font-stat text-5xl text-gold ${className}`}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}

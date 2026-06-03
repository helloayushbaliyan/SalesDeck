'use client'
import { useRef, useEffect } from 'react'
import { useInView, motion, useMotionValue, useTransform, animate } from 'framer-motion'

/**
 * RadialStat — self-drawing SVG ring that animates on scroll.
 * Center displays an animated counting value + prefix/suffix.
 *
 * @param {number} value    — target count value
 * @param {number} max      — maximum value (for progress calculation)
 * @param {string} prefix   — text before the number (e.g. "$")
 * @param {string} suffix   — text after the number (e.g. "M+")
 * @param {string} sublabel — smaller text below value
 * @param {string} color    — ring color
 */
export default function RadialStat({
  value,
  max,
  prefix = '',
  suffix = '',
  sublabel,
  color = '#C9A84C',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const radius = 50 // slightly reduced to give room for thicker stroke
  const circumference = 2 * Math.PI * radius
  const progress = Math.min(value / max, 1)
  const dashOffset = circumference * (1 - progress)

  // Generate safe ID for gradient using color hex
  const gradId = `grad-${color.replace('#', '')}`

  // Counting Animation values
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString('en-US'))

  useEffect(() => {
    if (isInView) {
      // Synchronize the circle draw and the number count
      animate(count, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 })
    }
  }, [isInView, count, value])

  return (
    <div ref={ref} className="flex flex-col items-center gap-4 w-full">
      <div className="relative w-36 h-36">
        {/* Glow effect under the ring */}
        <div 
          className="absolute inset-2 rounded-full blur-xl opacity-20 pointer-events-none transition-opacity duration-500"
          style={{ backgroundColor: color }}
        />

        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90 relative z-10">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color} />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          
          {/* Track ring */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.04)"
            strokeWidth="5"
          />
          
          {/* Animated progress ring */}
          <motion.circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset: dashOffset } : {}}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          />
        </svg>

        {/* Center text with live animated counter */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
          <span 
            className="font-stat text-3xl sm:text-3.5xl tracking-wider drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] flex items-center justify-center" 
            style={{ color }}
          >
            <span>{prefix}</span>
            <motion.span>{rounded}</motion.span>
            <span>{suffix}</span>
          </span>
        </div>
      </div>
      
      <span className="font-body text-xs text-white/50 text-center uppercase tracking-widest leading-relaxed px-2">
        {sublabel}
      </span>
    </div>
  )
}

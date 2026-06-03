'use client'
import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * TiltCard — mouse-tracking 3D perspective tilt with holographic shine.
 * Wrap any card content with this for a premium hover effect.
 *
 * @param {number} intensity — max tilt degrees (default 12)
 */
export default function TiltCard({ children, className = '', intensity = 12 }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const xSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const ySpring = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(ySpring, [-0.5, 0.5], [intensity, -intensity])
  const rotateY = useTransform(xSpring, [-0.5, 0.5], [-intensity, intensity])

  // Shine position follows mouse
  const shineX = useTransform(xSpring, [-0.5, 0.5], [0, 100])
  const shineY = useTransform(ySpring, [-0.5, 0.5], [0, 100])

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      className={`relative ${className}`}
    >
      {/* Holographic shine overlay */}
      <motion.div
        style={{
          background: useTransform(
            [shineX, shineY],
            ([sx, sy]) =>
              `radial-gradient(circle at ${sx}% ${sy}%, rgba(201,168,76,0.12) 0%, transparent 70%)`,
          ),
        }}
        className="absolute inset-0 rounded-[inherit] pointer-events-none z-10"
      />
      {children}
    </motion.div>
  )
}

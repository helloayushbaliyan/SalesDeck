'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PROSPECT_TYPES = [
  {
    id: 'retailer',
    icon: '🏬',
    title: 'RETAILER',
    subtitle: "I'm looking for a space to open or expand",
    color: '#C9A84C',
    highlight: 'Leasing, Foot Traffic & Retail Mix',
  },
  {
    id: 'sponsor',
    icon: '🤝',
    title: 'BRAND PARTNER',
    subtitle: 'I want to activate my brand at scale',
    color: '#00B4D8',
    highlight: 'Audience Data, Sponsorship Tiers & Reach',
  },
  {
    id: 'event',
    icon: '🎤',
    title: 'EVENT PROMOTER',
    subtitle: "I'm looking to book a world-class venue",
    color: '#7B2FBE',
    highlight: 'Venues, Capacity & Past Events',
  },
]

/**
 * ProspectGate — full-screen overlay shown before the main deck.
 * User selects who they are → the gate animates away.
 * Selection is passed up via `onSelect(type)`.
 */
export default function ProspectGate({ onSelect }) {
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)

  const handleSelect = (type) => {
    setSelected(type.id)
    setTimeout(() => onSelect(type), 700)
  }

  const handleSkip = () => {
    setSelected('skip')
    setTimeout(() => onSelect(null), 500)
  }

  // Dismiss overlay when user scrolls/wheels the page
  useEffect(() => {
    let dismissed = false
    const handleScrollDismiss = (e) => {
      // Prevent double triggers
      if (dismissed || selected) return
      dismissed = true
      handleSkip()
    }

    window.addEventListener('wheel', handleScrollDismiss, { passive: true })
    window.addEventListener('touchmove', handleScrollDismiss, { passive: true })

    return () => {
      window.removeEventListener('wheel', handleScrollDismiss)
      window.removeEventListener('touchmove', handleScrollDismiss)
    }
  }, [selected])


  return (
    <motion.div
      key="prospect-gate"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 bg-dream-black z-[9990] flex flex-col items-center justify-center px-6"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-body text-sm tracking-[0.3em] text-gold uppercase mb-4"
        >
          American Dream
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="font-display text-4xl md:text-6xl text-white mb-4"
        >
          Who are you here for?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="font-body text-white/40 mb-16"
        >
          We'll tailor your experience
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROSPECT_TYPES.map((type, i) => (
            <motion.button
              key={type.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.12 }}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onHoverStart={() => setHovered(type.id)}
              onHoverEnd={() => setHovered(null)}
              onClick={() => handleSelect(type)}
              data-cursor="SELECT"
              className="relative p-8 rounded-2xl border text-left transition-all duration-300"
              style={{
                borderColor:
                  hovered === type.id || selected === type.id
                    ? type.color
                    : 'rgba(255,255,255,0.08)',
                background:
                  selected === type.id
                    ? `${type.color}20`
                    : hovered === type.id
                      ? `${type.color}0A`
                      : 'rgba(255,255,255,0.02)',
              }}
            >
              <span className="text-4xl mb-4 block">{type.icon}</span>
              <h3
                className="font-stat text-2xl mb-2 tracking-widest"
                style={{ color: type.color }}
              >
                {type.title}
              </h3>
              <p className="font-body text-sm text-white/50 mb-4">
                {type.subtitle}
              </p>
              <AnimatePresence>
                {hovered === type.id && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="font-body text-xs"
                    style={{ color: type.color }}
                  >
                    Highlights: {type.highlight}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          onClick={handleSkip}
          className="mt-12 font-body text-xs text-white/20 tracking-widest uppercase hover:text-white/40 transition-colors"
        >
          Or scroll to explore everything →
        </motion.button>
      </div>
    </motion.div>
  )
}

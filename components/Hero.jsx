'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Play } from 'lucide-react'
import ParticleField from './ui/ParticleField'

// ── Animate word-by-word (not letter-by-letter) to prevent mid-word breaks ──
const WORDS = ['THE', 'FUTURE', 'OF', 'RETAIL', 'IS', 'HERE.']

const wordContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
}
const wordVariants = {
  hidden:  { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero({ prospect }) {
  const [isPlaying, setIsPlaying] = useState(false)
  
  const scrollToNext = () =>
    document.getElementById('property')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden gradient-bg"
    >
      {/* Interactive particle canvas background */}
      <ParticleField />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold/5 blur-[130px]" />
      </div>

      {/* ── Main content — pt-24 pushes it below the fixed nav (h-16 = 64px) ── */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto w-full pt-24 pb-8">

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-gold text-xs sm:text-sm uppercase tracking-[0.35em] mb-8 font-body"
        >
          East Rutherford, NJ
        </motion.p>

        {/* ── Headline — word-by-word animation, no mid-word breaks ── */}
        <motion.h1
          variants={wordContainerVariants}
          initial="hidden"
          animate="visible"
          className="font-display font-bold text-white leading-[1.1] mb-8"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
        >
          {WORDS.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
              <motion.span
                variants={wordVariants}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="text-white/55 text-base sm:text-xl mb-10 font-body"
        >
          3 Million Sq Ft.&nbsp;&nbsp;40M+ Annual Visitors.&nbsp;&nbsp;One Destination.
          {prospect?.id === 'retailer' && (
            <span className="block mt-3 text-gold font-semibold tracking-[0.2em] text-xs sm:text-sm uppercase">
              ✦ Customized Leasing Deck — Your Future Flagship Awaits ✦
            </span>
          )}
          {prospect?.id === 'sponsor' && (
            <span className="block mt-3 text-accent-teal font-semibold tracking-[0.2em] text-xs sm:text-sm uppercase">
              ✦ Customized Partnerships Deck — Empower Your Brand ✦
            </span>
          )}
          {prospect?.id === 'event' && (
            <span className="block mt-3 text-accent-purple font-semibold tracking-[0.2em] text-xs sm:text-sm uppercase">
              ✦ Customized Venues Deck — Unparalleled Exhibition Platforms ✦
            </span>
          )}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={scrollToNext}
            className="px-8 py-4 bg-gold text-dream-black text-sm tracking-widest uppercase font-body font-semibold rounded-md hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] cursor-pointer"
          >
            Explore the Deck
          </button>
          <button
            onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border border-gold text-gold text-sm tracking-widest uppercase font-body hover:bg-gold/10 transition-all duration-300 rounded-md cursor-pointer"
          >
            Book a Call
          </button>
        </motion.div>
      </div>

      {/* ── Interactive Video Embed Card ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.0, duration: 0.9 }}
        className="relative z-10 w-full max-w-3xl mx-auto px-6 pb-16"
      >
        {isPlaying ? (
          <div className="relative rounded-2xl overflow-hidden border border-dream-border shadow-[0_0_60px_rgba(0,0,0,0.8)] aspect-video bg-black">
            <iframe
              src="https://www.youtube.com/embed/R9_C91R0rGg?autoplay=1&rel=0&modestbranding=1"
              title="American Dream Mall Walking Tour"
              className="absolute inset-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div
            onClick={() => setIsPlaying(true)}
            data-cursor="PLAY"
            className="block relative rounded-2xl overflow-hidden border border-dream-border shadow-[0_0_60px_rgba(0,0,0,0.8)] aspect-video group cursor-pointer"
          >
            {/* Gradient preview bg */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a0f00] via-[#0d0a0a] to-[#0a0a1a]" />

            {/* Subtle gold lines */}
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'linear-gradient(rgba(201,168,76,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)',
                backgroundSize: '60px 60px',
              }}
            />

            {/* Center play button */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 rounded-full bg-gold/20 border-2 border-gold/60 flex items-center justify-center group-hover:bg-gold/30 transition-all duration-300 backdrop-blur-sm"
              >
                <Play size={24} className="text-gold ml-1 fill-gold" />
              </motion.div>
              <div className="text-center">
                <p className="text-white/80 font-body text-sm tracking-widest uppercase mb-1">
                  American Dream Experience
                </p>
                <p className="text-white/30 font-body text-xs">
                  Click to Watch Walkthrough Video
                </p>
              </div>
            </div>

            {/* Corner badge */}
            <div className="absolute top-4 right-4 px-3 py-1 bg-gold/20 border border-gold/30 rounded-full">
              <span className="text-gold text-xs font-body tracking-widest uppercase">Video Tour</span>
            </div>
          </div>
        )}
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.6 }}
        onClick={scrollToNext}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 hover:text-gold transition-colors bounce-arrow cursor-pointer"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </motion.button>
    </section>
  )
}


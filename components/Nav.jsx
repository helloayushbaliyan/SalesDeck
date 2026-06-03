'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV_SECTIONS = [
  { id: 'hero',        label: 'Home' },
  { id: 'property',   label: 'Scale' },
  { id: 'retail',     label: 'Retail' },
  { id: 'luxury',     label: 'Luxury' },
  { id: 'dining',     label: 'Dining' },
  { id: 'attractions',label: 'Attractions' },
  { id: 'events',     label: 'Events' },
  { id: 'venues',     label: 'Venues' },
  { id: 'cta',        label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled]         = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [mobileOpen, setMobileOpen]     = useState(false)

  // Detect scroll to toggle nav background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observers = NAV_SECTIONS.map(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { threshold: 0.3 },
      )
      obs.observe(el)
      return obs
    }).filter(Boolean)

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      {/* ── Top Bar ── */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-[2px] left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'bg-dream-black/90 backdrop-blur-xl border-b border-dream-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo('hero')}
            className="font-display text-xl font-bold tracking-widest text-white hover:text-gold transition-colors"
          >
            AMERICAN <span className="text-gold">DREAM</span>
          </button>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_SECTIONS.slice(1, -1).map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`px-3 py-1.5 text-xs tracking-widest uppercase font-body transition-all duration-300 rounded-md ${
                  activeSection === id
                    ? 'text-gold'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo('cta')}
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs tracking-widest uppercase border border-gold text-gold hover:bg-gold hover:text-dream-black transition-all duration-300 rounded-md font-body"
            >
              Book a Call
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-white/70 hover:text-white"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Side Dot Navigation (desktop) ── */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[100] hidden lg:flex flex-col gap-3">
        {NAV_SECTIONS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            title={label}
            className="group relative flex items-center justify-end"
          >
            <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-gold whitespace-nowrap bg-dream-dark px-2 py-1 rounded">
              {label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                activeSection === id
                  ? 'w-2.5 h-2.5 bg-gold shadow-[0_0_8px_rgba(201,168,76,0.8)]'
                  : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'
              }`}
            />
          </button>
        ))}
      </div>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/70 z-[200] lg:hidden"
            />
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-72 bg-dream-dark border-l border-dream-border z-[201] flex flex-col p-8 lg:hidden"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="self-end text-white/50 hover:text-white mb-10"
              >
                <X size={22} />
              </button>
              <p className="text-xs text-gold tracking-widest uppercase mb-6 font-body">
                Navigation
              </p>
              <nav className="flex flex-col gap-1">
                {NAV_SECTIONS.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    className={`text-left px-4 py-3 rounded-lg text-sm tracking-widest uppercase font-body transition-all ${
                      activeSection === id
                        ? 'bg-gold/10 text-gold'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

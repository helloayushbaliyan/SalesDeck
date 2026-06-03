'use client'
import { useState, Suspense } from 'react'
import dynamic from 'next/dynamic'
import { AnimatePresence, motion } from 'framer-motion'

// Always-visible components (no dynamic import needed)
import Nav          from '@/components/Nav'
import Hero         from '@/components/Hero'
import Property     from '@/components/Property'
import Retail       from '@/components/Retail'
import Luxury       from '@/components/Luxury'
import Dining       from '@/components/Dining'
import Events       from '@/components/Events'
import Venues       from '@/components/Venues'
import CTA          from '@/components/CTA'
import Modal        from '@/components/Modal'
import ProspectGate from '@/components/ProspectGate'

// Heavy sections — dynamically imported (code-split, SSR disabled)
const Attractions = dynamic(
  () => import('@/components/Attractions'),
  { ssr: false, loading: () => <div className="h-screen bg-dream-black" /> },
)

// ProgressBar also uses Framer Motion scroll — load client-only
const ProgressBar = dynamic(
  () => import('@/components/ui/ProgressBar'),
  { ssr: false },
)

export default function Home() {
  const [modal, setModal] = useState({ open: false, type: 'lease' })
  const [prospect, setProspect] = useState(null)
  const [showGate, setShowGate] = useState(true)

  const openModal  = (type) => setModal({ open: true, type })
  const closeModal = ()     => setModal((m) => ({ ...m, open: false }))

  const handleSelectProspect = (selectedType) => {
    setProspect(selectedType)
    setShowGate(false)
  }

  // Filter sections dynamically based on user profile choice
  const showSection = (sectionName) => {
    if (!prospect) return true
    switch (prospect.id) {
      case 'retailer':
        return ['hero', 'property', 'retail', 'luxury', 'dining', 'cta'].includes(sectionName)
      case 'sponsor':
        return ['hero', 'property', 'attractions', 'events', 'cta'].includes(sectionName)
      case 'event':
        return ['hero', 'attractions', 'events', 'venues', 'cta'].includes(sectionName)
      default:
        return true
    }
  }

  return (
    <>
      {/* Prospect Gate Overlay */}
      <AnimatePresence mode="wait">
        {showGate && (
          <ProspectGate onSelect={handleSelectProspect} />
        )}
      </AnimatePresence>

      {/* Reading progress bar */}
      <ProgressBar />

      {/* Sticky navigation */}
      <Nav prospect={prospect} />

      {/* ── Sections ── */}
      <main>
        {showSection('hero') && <Hero prospect={prospect} />}

        {showSection('property') && <Property prospect={prospect} />}

        {showSection('retail') && <Retail onOpenModal={openModal} prospect={prospect} />}

        {showSection('luxury') && <Luxury onOpenModal={openModal} prospect={prospect} />}

        {showSection('dining') && <Dining onOpenModal={openModal} prospect={prospect} />}

        {/* Dynamically imported heavy section */}
        {showSection('attractions') && (
          <Suspense fallback={<div className="h-screen bg-dream-black" />}>
            <Attractions prospect={prospect} />
          </Suspense>
        )}

        {showSection('events') && <Events onOpenModal={openModal} prospect={prospect} />}

        {showSection('venues') && <Venues onOpenModal={openModal} prospect={prospect} />}

        {showSection('cta') && <CTA onOpenModal={openModal} prospect={prospect} />}
      </main>

      {/* Floating Personalization Controller */}
      <AnimatePresence>
        {prospect && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 left-6 z-[95] flex items-center gap-3 px-4 py-2.5 rounded-full bg-dream-card/95 border border-white/10 backdrop-blur-md shadow-2xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: prospect.color }}></span>
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: prospect.color }}></span>
            </span>
            <span className="font-body text-[10px] sm:text-xs text-white/80">
              Curated for <strong style={{ color: prospect.color }} className="font-semibold">{prospect.title}</strong>
            </span>
            <button
              onClick={() => {
                setProspect(null)
                setShowGate(true)
              }}
              className="text-[9px] uppercase font-body tracking-widest text-white/40 hover:text-gold transition-colors pl-2 border-l border-white/10 cursor-pointer ml-1"
            >
              Reset
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global modal */}
      <Modal
        isOpen={modal.open}
        onClose={closeModal}
        type={modal.type}
      />
    </>
  )
}


'use client'
import { useState, Suspense } from 'react'
import dynamic from 'next/dynamic'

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

  const openModal  = (type) => setModal({ open: true, type })
  const closeModal = ()     => setModal((m) => ({ ...m, open: false }))

  return (
    <>
      {/* Reading progress bar */}
      <ProgressBar />

      {/* Sticky navigation */}
      <Nav />

      {/* ── Sections ── */}
      <main>
        <Hero />

        <Property />

        <Retail       onOpenModal={openModal} />

        <Luxury       onOpenModal={openModal} />

        <Dining       onOpenModal={openModal} />

        {/* Dynamically imported heavy section */}
        <Suspense fallback={<div className="h-screen bg-dream-black" />}>
          <Attractions />
        </Suspense>

        <Events       onOpenModal={openModal} />

        <Venues       onOpenModal={openModal} />

        <CTA          onOpenModal={openModal} />
      </main>

      {/* Global modal */}
      <Modal
        isOpen={modal.open}
        onClose={closeModal}
        type={modal.type}
      />
    </>
  )
}

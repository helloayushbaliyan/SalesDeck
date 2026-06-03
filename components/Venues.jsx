'use client'
import { motion } from 'framer-motion'
import SectionReveal from './ui/SectionReveal'

const VENUES = [
  {
    icon: '🎭',
    name: 'Performing Arts Center',
    subtitle: 'Broadway-caliber productions. Mall-scale audiences.',
    specs: [
      '1,000+ seat capacity',
      'Full stage & rigging',
      'Professional A/V & lighting',
      'Green rooms & backstage support',
    ],
    desc: 'A dedicated performing arts center purpose-built for live entertainment at every scale — from intimate productions to full Broadway-caliber shows with a built-in audience.',
    accent: '#C9A84C',
    gradient: 'from-yellow-900/30',
  },
  {
    icon: '🏛️',
    name: 'Exposition Center',
    subtitle: 'Trade shows, conventions, mega-activations.',
    specs: [
      '50,000 sq ft flexible space',
      'Drive-in loading docks',
      'Grid-level power & data',
      'Modular walls & configurations',
    ],
    desc: 'One of the most flexible convention venues in the tri-state area. Set up a trade show, convention, or brand mega-activation with unparalleled infrastructure and instant audience.',
    accent: '#00B4D8',
    gradient: 'from-blue-900/30',
  },
  {
    icon: '🌳',
    name: 'Outdoor Plazas & Activation Zones',
    subtitle: 'Year-round programmable space at max footfall.',
    specs: [
      'Year-round outdoor programming',
      'Adjacent to main entrances',
      'Maximum footfall exposure',
      'Seasonal & permanent installs',
    ],
    desc: 'Programmable outdoor plazas positioned at peak-traffic entrances. Perfect for seasonal activations, pop-up installations, and experiential campaigns at the busiest retail destination in NJ.',
    accent: '#2D6A4F',
    gradient: 'from-green-900/30',
  },
]

export default function Venues({ onOpenModal }) {
  return (
    <section id="venues" className="bg-dream-dark py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <SectionReveal>
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-3">Venues</p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-white section-title mb-16">
            World-Class Venues
          </h2>
        </SectionReveal>

        {/* Venue cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {VENUES.map((venue, i) => (
            <SectionReveal key={venue.name} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className={`relative h-full rounded-2xl border overflow-hidden bg-dream-card flex flex-col`}
                style={{ borderColor: `${venue.accent}25` }}
              >
                {/* Gradient header */}
                <div
                  className={`bg-gradient-to-br ${venue.gradient} to-transparent p-8 border-b`}
                  style={{ borderColor: `${venue.accent}15` }}
                >
                  <div className="text-5xl mb-5">{venue.icon}</div>
                  <h3
                    className="font-display text-2xl font-bold mb-2"
                    style={{ color: venue.accent }}
                  >
                    {venue.name}
                  </h3>
                  <p className="text-white/55 font-body text-sm italic">{venue.subtitle}</p>
                </div>

                {/* Specs */}
                <div className="p-8 flex flex-col flex-1">
                  <ul className="space-y-2 mb-6">
                    {venue.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-3 text-white/70 font-body text-sm">
                        <span className="w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: venue.accent }} />
                        {spec}
                      </li>
                    ))}
                  </ul>
                  <p className="text-white/45 font-body text-sm leading-relaxed mb-8 flex-1">
                    {venue.desc}
                  </p>
                  <button
                    onClick={() => onOpenModal('event')}
                    className="w-full py-3 text-xs tracking-[0.25em] uppercase font-body rounded-md border transition-all duration-300 hover:text-dream-black"
                    style={{
                      borderColor: venue.accent,
                      color: venue.accent,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = venue.accent
                      e.currentTarget.style.color = '#0A0A0A'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                      e.currentTarget.style.color = venue.accent
                    }}
                  >
                    Inquire About This Venue →
                  </button>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

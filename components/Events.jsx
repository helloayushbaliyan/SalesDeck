'use client'
import { motion } from 'framer-motion'
import SectionReveal from './ui/SectionReveal'

const EVENT_TYPES = [
  { icon: '🎤', name: 'Concerts & Performances',      desc: 'Stadium-scale energy in a climate-controlled world-class venue.' },
  { icon: '🚀', name: 'Product Launches',              desc: 'Make your launch the moment everyone talks about.' },
  { icon: '👗', name: 'Fashion Shows & Runways',       desc: 'The runway America was waiting for.' },
  { icon: '🏢', name: 'Corporate Events & Offsites',   desc: '50,000 sq ft of flexible conference and convention space.' },
  { icon: '🌟', name: 'Celebrity Appearances',         desc: 'Bring your talent to an audience that is already there.' },
  { icon: '📱', name: 'Brand Activations',             desc: "Pop-ups, immersive installations, and 40M+ eyeballs." },
]

const PLATFORM_STATS = [
  { value: '300+',   label: 'Events per Year' },
  { value: '2M sq ft', label: 'Programmable Space' },
  { value: '18 hrs', label: 'Daily Foot Traffic Window' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Events({ onOpenModal }) {
  return (
    <section id="events" className="bg-dream-black py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <SectionReveal>
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-3">Events Platform</p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-white section-title mb-6">
            More Than a Mall.<br />A Global Platform.
          </h2>
          <p className="text-white/50 font-body text-lg max-w-2xl mb-16">
            American Dream is the most powerful brand activation platform in the country.
            300+ events per year. 40M+ organic visitors. A built-in audience money can't buy.
          </p>
        </SectionReveal>

        {/* Event type cards — horizontal scroll on mobile */}
        <SectionReveal delay={0.1} className="mb-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {EVENT_TYPES.map((e) => (
              <motion.div
                key={e.name}
                variants={itemVariants}
                className="glass-card p-7 group hover:border-gold/30 hover:-translate-y-1 transition-all duration-400 cursor-default"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {e.icon}
                </div>
                <h3 className="font-body font-semibold text-white mb-2">{e.name}</h3>
                <p className="text-white/50 font-body text-sm leading-relaxed">{e.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </SectionReveal>

        {/* Platform stats */}
        <SectionReveal delay={0.15}>
          <div className="grid grid-cols-3 gap-px bg-dream-border rounded-2xl overflow-hidden mb-10">
            {PLATFORM_STATS.map(({ value, label }) => (
              <div key={label} className="bg-dream-card py-8 px-6 text-center">
                <p className="font-stat text-4xl text-gold mb-2">{value}</p>
                <p className="text-white/50 text-xs uppercase tracking-widest font-body">{label}</p>
              </div>
            ))}
          </div>
        </SectionReveal>

        {/* CTA */}
        <SectionReveal delay={0.2} className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenModal('event')}
            className="px-10 py-4 bg-gold text-dream-black text-xs tracking-[0.3em] uppercase font-body font-semibold rounded-md hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,168,76,0.3)]"
          >
            Plan Your Event →
          </motion.button>
        </SectionReveal>
      </div>
    </section>
  )
}

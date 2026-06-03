'use client'
import { motion } from 'framer-motion'
import SectionReveal from './ui/SectionReveal'

const PATHS = [
  {
    icon: '🏬',
    type: 'LEASE A SPACE',
    desc: 'Join 500+ brands in the world\'s most exciting retail destination. Flagship, inline, or pop-up — we have the perfect position for your brand.',
    modalType: 'lease',
    accent: '#C9A84C',
  },
  {
    icon: '🤝',
    type: 'BECOME A PARTNER',
    desc: 'Reach 40M+ consumers annually with an unmatched brand partnership. Sponsorships, naming rights, and co-branded experiences.',
    modalType: 'sponsor',
    accent: '#00B4D8',
  },
  {
    icon: '🎤',
    type: 'BOOK A VENUE',
    desc: 'Access world-class venues and a built-in audience unlike any other. Performing Arts Center, Exposition Hall, and outdoor plazas.',
    modalType: 'event',
    accent: '#7B2FBE',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function CTA({ onOpenModal }) {
  return (
    <section id="cta" className="relative bg-dream-black py-28 px-6 overflow-hidden">
      {/* Gold ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <SectionReveal className="text-center mb-20">
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Get Started</p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
            Let's Build Something<br />Together
          </h2>
          <p className="text-white/50 font-body text-lg max-w-xl mx-auto">
            Whether you're leasing, partnering, or producing — American Dream is your platform.
          </p>
        </SectionReveal>

        {/* Path cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {PATHS.map((path) => (
            <motion.div
              key={path.type}
              variants={itemVariants}
              className="glass-card p-10 text-center group hover:-translate-y-2 transition-transform duration-400"
              style={{ borderColor: `${path.accent}20` }}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {path.icon}
              </div>
              <p
                className="font-stat text-2xl tracking-widest mb-4"
                style={{ color: path.accent }}
              >
                {path.type}
              </p>
              <p className="text-white/55 font-body text-sm leading-relaxed mb-8">
                {path.desc}
              </p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenModal(path.modalType)}
                className="w-full py-3 rounded-md text-xs tracking-widest uppercase font-body font-semibold transition-all duration-300"
                style={{ backgroundColor: path.accent, color: '#0A0A0A' }}
              >
                Get in Touch →
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer */}
        <div className="border-t border-dream-border pt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-xs font-body tracking-widest">
          <p>© 2024 American Dream · East Rutherford, NJ</p>
          <div className="flex gap-6">
            <a href="https://americandream.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
              americandream.com
            </a>
            <a href="mailto:leasing@americandream.com" className="hover:text-gold transition-colors">
              leasing@americandream.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

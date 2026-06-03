'use client'
import { motion } from 'framer-motion'
import SectionReveal from './ui/SectionReveal'

const DINING_CATEGORIES = [
  {
    icon: '🍽️',
    name: 'Fine Dining',
    desc: 'Cipriani, Jean-Georges concepts, and award-winning chefs curating unforgettable meals.',
    accent: '#C9A84C',
  },
  {
    icon: '🍜',
    name: 'Global Food Hall',
    desc: 'International concepts spanning five continents — from Tokyo ramen to Neapolitan pizza.',
    accent: '#00B4D8',
  },
  {
    icon: '🎬',
    name: 'Dine & Entertainment',
    desc: 'iPic luxury cinema dining, bowling lounges, and immersive dinner experiences.',
    accent: '#7B2FBE',
  },
  {
    icon: '☕',
    name: 'Cafés & Bars',
    desc: 'Artisanal coffee roasters, craft cocktail bars, and champagne lounges.',
    accent: '#2D6A4F',
  },
  {
    icon: '🌮',
    name: 'Quick Service',
    desc: 'Premium fast-casual concepts with diverse dietary options for every visitor.',
    accent: '#E85D04',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Dining({ onOpenModal }) {
  return (
    <section id="dining" className="bg-dream-dark py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <SectionReveal>
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-3">Food & Beverage</p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-white section-title mb-6">
            Dining as a Destination
          </h2>
          <p className="text-white/50 font-body text-lg max-w-2xl mb-16">
            100+ dining options across 500,000 sq ft of curated food and beverage
            real estate — the largest dining program in any mall in North America.
          </p>
        </SectionReveal>

        {/* Category cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16"
        >
          {DINING_CATEGORIES.map((cat) => (
            <motion.div
              key={cat.name}
              variants={itemVariants}
              className="glass-card p-6 group hover:-translate-y-1 transition-transform duration-400 cursor-default"
              style={{ borderColor: `${cat.accent}22` }}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </div>
              <h3
                className="font-display text-lg font-bold mb-3"
                style={{ color: cat.accent }}
              >
                {cat.name}
              </h3>
              <p className="text-white/55 font-body text-sm leading-relaxed">
                {cat.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stat + CTA bar */}
        <SectionReveal delay={0.2}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border border-dream-border rounded-2xl p-8 bg-dream-card">
            <div>
              <p className="font-stat text-4xl text-gold mb-1">100+</p>
              <p className="text-white/50 font-body text-sm">
                Dining options · 500,000 sq ft of F&B space
              </p>
            </div>
            <button
              onClick={() => onOpenModal('lease')}
              className="px-8 py-3 bg-gold text-dream-black text-xs tracking-widest uppercase font-body font-semibold rounded-md hover:bg-gold-light transition-all duration-300 whitespace-nowrap"
            >
              F&B Leasing Inquiries →
            </button>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionReveal from './ui/SectionReveal'

const CATEGORIES = ['All', 'Luxury', 'Fashion', 'Electronics', 'Specialty', 'Pop-Up']

const BRANDS = [
  { name: 'Hermès',           cat: 'Luxury'      },
  { name: 'Saks Fifth Avenue',cat: 'Luxury'      },
  { name: 'Louis Vuitton',    cat: 'Luxury'      },
  { name: 'Dior',             cat: 'Luxury'      },
  { name: 'Tiffany & Co.',    cat: 'Luxury'      },
  { name: 'Zara',             cat: 'Fashion'     },
  { name: 'H&M',              cat: 'Fashion'     },
  { name: 'Uniqlo',           cat: 'Fashion'     },
  { name: 'Mango',            cat: 'Fashion'     },
  { name: 'Zara Home',        cat: 'Fashion'     },
  { name: 'Apple',            cat: 'Electronics' },
  { name: 'Samsung',          cat: 'Electronics' },
  { name: 'Sony',             cat: 'Electronics' },
  { name: 'Lego',             cat: 'Specialty'   },
  { name: 'Primark',          cat: 'Specialty'   },
  { name: 'American Girl',    cat: 'Specialty'   },
  { name: 'H&M Home',         cat: 'Specialty'   },
  { name: 'Muji',             cat: 'Specialty'   },
  { name: 'Pop-Up Kitchen',   cat: 'Pop-Up'      },
  { name: 'Brand Lab',        cat: 'Pop-Up'      },
  { name: 'The Workshop',     cat: 'Pop-Up'      },
]

const LEASING_PATHS = [
  {
    icon: '🏛️',
    type: 'FLAGSHIP',
    tagline: 'Make your defining statement.',
    desc: "Anchor yourself in the mall that redefines North American retail. Premium corner positions, custom architecture, and a built-in audience of 40M+ annual visitors.",
    color: 'from-gold/20 to-transparent',
    border: 'border-gold/40',
  },
  {
    icon: '🏪',
    type: 'STANDARD RETAIL',
    tagline: 'Join the ecosystem.',
    desc: "A curated selection of inline and pad spaces across all three floors. High-traffic corridors, competitive per-square-foot rates, and flexible lease terms.",
    color: 'from-accent-teal/10 to-transparent',
    border: 'border-accent-teal/30',
  },
  {
    icon: '⚡',
    type: 'POP-UP',
    tagline: 'Test, activate, launch.',
    desc: "Short-term activations from 30 days to 6 months. Ideal for DTC brands, new market entries, and product launches in the highest-footfall mall in the Northeast.",
    color: 'from-accent-purple/10 to-transparent',
    border: 'border-accent-purple/30',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Retail({ onOpenModal }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = BRANDS.filter(
    (b) => activeCategory === 'All' || b.cat === activeCategory,
  )

  return (
    <section id="retail" className="bg-dream-black py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <SectionReveal>
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-3">The Retail Environment</p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-white section-title mb-14">
            A Retail Ecosystem<br />Unlike Any Other
          </h2>
        </SectionReveal>

        {/* Category Tabs */}
        <SectionReveal delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs tracking-widest uppercase font-body transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gold text-dream-black font-semibold'
                    : 'border border-dream-border text-white/50 hover:border-gold/40 hover:text-white/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </SectionReveal>

        {/* Brand Grid */}
        <SectionReveal delay={0.15}>
          <motion.div
            layout
            className="flex flex-wrap gap-3 mb-20"
          >
            {filtered.map((brand) => (
              <motion.span
                key={brand.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="px-4 py-2 rounded-lg border border-dream-border bg-dream-card text-white/70 text-sm font-body hover:border-gold/40 hover:text-white transition-all cursor-default"
              >
                {brand.name}
              </motion.span>
            ))}
          </motion.div>
        </SectionReveal>

        {/* Leasing Paths */}
        <SectionReveal delay={0.1}>
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-8">Leasing Paths</p>
        </SectionReveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {LEASING_PATHS.map((path) => (
            <motion.div
              key={path.type}
              variants={itemVariants}
              className={`relative rounded-2xl border ${path.border} p-8 bg-gradient-to-br ${path.color} bg-dream-card overflow-hidden group hover:-translate-y-1 transition-transform duration-400`}
            >
              <div className="text-4xl mb-5">{path.icon}</div>
              <p className="font-stat text-2xl text-white tracking-widest mb-2">{path.type}</p>
              <p className="text-gold text-sm italic font-body mb-4">{path.tagline}</p>
              <p className="text-white/60 font-body text-sm leading-relaxed mb-8">{path.desc}</p>
              <button
                onClick={() => onOpenModal('lease')}
                className="text-gold text-sm tracking-widest uppercase font-body hover:text-gold-light flex items-center gap-1 group-hover:gap-2 transition-all"
              >
                Inquire →
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

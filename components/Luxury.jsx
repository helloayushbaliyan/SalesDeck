'use client'
import { motion } from 'framer-motion'
import SectionReveal from './ui/SectionReveal'

const BRANDS = [
  'Hermès', 'Louis Vuitton', 'Dolce & Gabbana', 'Tiffany & Co.', 'Dior', 'Gucci',
]

export default function Luxury({ onOpenModal }) {
  return (
    <section
      id="luxury"
      className="relative bg-[#0D0B08] py-32 px-6 overflow-hidden grain-texture"
    >
      {/* Gold ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none">
        <div className="w-full h-full rounded-full bg-gold/5 blur-[100px]" />
      </div>

      {/* Thin gold horizontal lines */}
      <div className="absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Eyebrow */}
        <SectionReveal>
          <p className="text-gold text-xs tracking-[0.4em] uppercase font-body mb-6">
            The Luxury Experience
          </p>
        </SectionReveal>

        {/* Headline */}
        <SectionReveal delay={0.1}>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
            Where Luxury<br />
            <span className="gold-text">Finds Its Audience</span>
          </h2>
        </SectionReveal>

        {/* Subtext */}
        <SectionReveal delay={0.2}>
          <p className="text-white/55 font-body text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed mb-16">
            The only destination in the metro area pairing world-class luxury brands
            with 40 million annual touchpoints. No other address in the Northeast
            delivers this confluence of prestige and volume.
          </p>
        </SectionReveal>

        {/* Brand name marquee */}
        <SectionReveal delay={0.25}>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-4 mb-4">
            {BRANDS.map((brand, i) => (
              <motion.span
                key={brand}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                className="font-display text-xl sm:text-2xl gold-text font-semibold"
              >
                {brand}
                {i < BRANDS.length - 1 && (
                  <span className="text-gold/40 mx-4 font-light">·</span>
                )}
              </motion.span>
            ))}
          </div>
        </SectionReveal>

        {/* Divider */}
        <SectionReveal delay={0.35}>
          <div className="w-24 h-px bg-gold/30 mx-auto my-14" />
        </SectionReveal>

        {/* Bottom stat */}
        <SectionReveal delay={0.4}>
          <p className="font-stat text-2xl sm:text-3xl text-white/80 tracking-widest mb-10">
            THE MOST VISITED LUXURY DESTINATION IN THE NORTHEAST.
          </p>
        </SectionReveal>

        {/* CTA */}
        <SectionReveal delay={0.45}>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenModal('lease')}
            className="inline-flex items-center gap-3 px-10 py-4 border border-gold text-gold text-xs tracking-[0.3em] uppercase font-body hover:bg-gold hover:text-dream-black transition-all duration-400 rounded-md"
          >
            Join the Collection →
          </motion.button>
        </SectionReveal>
      </div>
    </section>
  )
}

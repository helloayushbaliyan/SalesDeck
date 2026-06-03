'use client'
import StatCounter from './ui/StatCounter'
import RadialStat from './ui/RadialStat'
import SectionReveal from './ui/SectionReveal'
import TiltCard from './ui/TiltCard'
import { motion } from 'framer-motion'

const RADIAL_STATS = [
  { value: 3,   max: 5,   prefix: '',  suffix: 'M',  sublabel: 'Total Square Feet',  color: '#C9A84C' },
  { value: 40,  max: 50,  prefix: '',  suffix: 'M+', sublabel: 'Annual Visitors',    color: '#00B4D8' },
  { value: 500, max: 600, prefix: '',  suffix: '+',  sublabel: 'Brands & Tenants',   color: '#7B2FBE' },
  { value: 5,   max: 6,   prefix: '$', suffix: 'B',  sublabel: 'Total Investment',   color: '#2D6A4F' },
]

const DEMOGRAPHICS = [
  { label: 'Median HHI', value: '$95K+' },
  { label: 'Core Age',   value: '18 – 45' },
  { label: 'Tourism',    value: 'International Draw' },
]

export default function Property({ prospect }) {
  return (
    <section
      id="property"
      className="bg-dream-dark py-28 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <SectionReveal>
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-3">
            The Property
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-white section-title mb-20">
            Scale That Changes<br />Everything
          </h2>
        </SectionReveal>

        {/* Radial stat rings */}
        <SectionReveal delay={0.1}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {RADIAL_STATS.map((s) => (
              <TiltCard key={s.sublabel} className="h-full rounded-2xl" intensity={8}>
                <div 
                  className="glass-card h-full p-8 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden bg-dream-card border transition-all duration-500 hover:scale-[1.03] group"
                  style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${s.color}40`
                    e.currentTarget.style.boxShadow = `0 0 30px ${s.color}10`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {/* Glowing background light on hover */}
                  <div 
                    className="absolute -bottom-10 -right-10 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                    style={{ backgroundColor: s.color }}
                  />
                  <RadialStat {...s} />
                </div>
              </TiltCard>
            ))}
          </div>
        </SectionReveal>

        {/* 2-col layout: Location + Map */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left — location info */}
          <SectionReveal>
            <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-4">Location</p>
            <h3 className="font-display text-3xl font-bold text-white mb-6">
              The Center of the<br />Northeast Corridor
            </h3>
            <p className="text-white/60 font-body leading-relaxed mb-6">
              Situated at the crossroads of the NY metro area, American Dream delivers
              unmatched regional access. With NJ Transit rail service, direct highway
              connections via Routes 3 and 17, and proximity to three major airports,
              getting here is effortless — from anywhere.
            </p>
            <div className="space-y-3">
              {[
                '🚆  NJ Transit — direct rail access',
                '🛣️  Routes 3 & 17 intersection',
                '✈️  10 miles from Midtown Manhattan',
                '🌍  60-mile primary catchment radius',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-white/70 font-body text-sm">
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </SectionReveal>

          {/* Right — SVG catchment map */}
          <SectionReveal delay={0.2}>
            <div className="relative bg-dream-card rounded-2xl border border-dream-border p-8 h-80 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 320 280" className="w-full h-full" aria-label="60-mile catchment radius map">
                {/* Background */}
                <rect width="320" height="280" fill="#111111" />
                {/* Catchment circles */}
                <circle cx="160" cy="140" r="120" fill="none" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
                <circle cx="160" cy="140" r="80"  fill="none" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.6" />
                <circle cx="160" cy="140" r="40"  fill="rgba(201,168,76,0.08)" stroke="#C9A84C" strokeWidth="1" />
                {/* Location dot */}
                <circle cx="160" cy="140" r="6" fill="#C9A84C" />
                <circle cx="160" cy="140" r="3" fill="#0A0A0A" />
                {/* City dots */}
                {[
                  { x: 200, y: 100, label: 'NYC' },
                  { x: 100, y: 90,  label: 'Newark' },
                  { x: 220, y: 170, label: 'Brooklyn' },
                  { x: 240, y: 80,  label: 'Queens' },
                  { x: 80,  y: 170, label: 'Trenton' },
                  { x: 260, y: 140, label: 'Long Island' },
                ].map(({ x, y, label }) => (
                  <g key={label}>
                    <circle cx={x} cy={y} r="2.5" fill="#ffffff" opacity="0.6" />
                    <text x={x + 5} y={y + 4} fill="#ffffff" fontSize="8" opacity="0.5" fontFamily="sans-serif">{label}</text>
                  </g>
                ))}
                {/* Label */}
                <text x="160" y="260" textAnchor="middle" fill="#C9A84C" fontSize="10" fontFamily="sans-serif" opacity="0.8">
                  60-Mile Catchment Radius
                </text>
              </svg>
            </div>
          </SectionReveal>
        </div>

        {/* Demographics bar */}
        <SectionReveal delay={0.1}>
          <div className="grid grid-cols-3 divide-x divide-dream-border border border-dream-border rounded-2xl overflow-hidden">
            {DEMOGRAPHICS.map(({ label, value }) => (
              <div key={label} className="py-8 px-6 text-center bg-dream-card hover:bg-dream-card/80 transition-colors">
                <p className="font-stat text-3xl text-gold mb-2">{value}</p>
                <p className="text-white/50 text-sm uppercase tracking-widest font-body">{label}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

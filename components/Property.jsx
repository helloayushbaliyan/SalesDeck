'use client'
import StatCounter from './ui/StatCounter'
import SectionReveal from './ui/SectionReveal'
import { motion } from 'framer-motion'

const STATS = [
  { value: 3000000, suffix: '', prefix: '', label: 'Total Square Feet', note: 'Under one roof' },
  { value: 40,      suffix: 'M+',prefix: '', label: 'Annual Visitors',   note: 'And growing' },
  { value: 500,     suffix: '+', prefix: '', label: 'Brands & Tenants',  note: 'World-class lineup' },
  { value: 5,       suffix: 'B', prefix: '$',label: 'Total Investment',  note: 'In infrastructure' },
]

const DEMOGRAPHICS = [
  { label: 'Median HHI', value: '$95K+' },
  { label: 'Core Age',   value: '18 – 45' },
  { label: 'Tourism',    value: 'International Draw' },
]

export default function Property() {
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

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {STATS.map((s, i) => (
            <SectionReveal key={s.label} delay={i * 0.1}>
              <div className="glass-card p-8 text-center group hover:border-gold/40 transition-all duration-500">
                <StatCounter value={s.value} suffix={s.suffix} prefix={s.prefix} className="text-5xl lg:text-6xl" />
                <p className="mt-4 text-white font-display text-lg font-semibold">{s.label}</p>
                <p className="mt-1 text-white/40 text-sm font-body">{s.note}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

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

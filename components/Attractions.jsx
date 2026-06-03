'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionReveal from './ui/SectionReveal'

const ATTRACTIONS = [
  {
    id: 'nickelodeon',
    icon: '🎢',
    name: 'Nickelodeon Universe',
    tagline: "America's Largest Indoor Theme Park",
    stats: ['35+ rides & attractions', '8-story indoor park', '3M+ sq ft entertainment zone'],
    desc: "An epic, multi-story theme park packed with Nickelodeon's most iconic characters. From heart-pounding roller coasters to family-friendly adventures — there is nothing like this indoors, anywhere in America.",
    bg: 'from-orange-900/40 to-dream-black',
    accent: '#FF6B35',
  },
  {
    id: 'dreamworks',
    icon: '💧',
    name: 'DreamWorks Water Park',
    tagline: "North America's Largest Indoor Water Park",
    stats: ['15+ water attractions', '532,000 sq ft', 'Year-round 84°F'],
    desc: "DreamWorks characters come to life in the world's most spectacular indoor water park. Open 365 days a year at a perfect 84°F — regardless of what's happening outside.",
    bg: 'from-blue-900/40 to-dream-black',
    accent: '#00B4D8',
  },
  {
    id: 'bigsnow',
    icon: '🎿',
    name: 'Big SNOW',
    tagline: "America's First Indoor Real-Snow Ski Slope",
    stats: ['Real snow, year-round', '1,000 ft main run', "World's largest indoor slope"],
    desc: "The first and only indoor real-snow ski and snowboard destination in North America. Beginner to advanced terrain, ski school, equipment rentals — skiing reimagined for a new generation.",
    bg: 'from-sky-900/40 to-dream-black',
    accent: '#E8F4FD',
  },
  {
    id: 'ice',
    icon: '⛸️',
    name: 'Ice Skating Rink',
    tagline: 'Year-Round Winter Wonderland',
    stats: ['Olympic-size rink', 'Year-round skating', 'Skating school on-site'],
    desc: "A full-size Olympic rink open every single day of the year. Whether you are a seasoned skater or just starting out, the American Dream rink delivers magic on ice — no matter the season.",
    bg: 'from-cyan-900/30 to-dream-black',
    accent: '#A8DADC',
  },
  {
    id: 'mirror',
    icon: '🎭',
    name: 'Mirror Maze & Arcade',
    tagline: 'Get Lost in a World of Illusions',
    stats: ['Infinity mirror maze', '200+ arcade games', 'VR experiences'],
    desc: "An immersive mirror maze meets a state-of-the-art arcade. Perfect for families, date nights, and group outings — with VR experiences, laser tag, and competitive gaming.",
    bg: 'from-purple-900/30 to-dream-black',
    accent: '#7B2FBE',
  },
  {
    id: 'golf',
    icon: '⛳',
    name: 'Miniature Golf',
    tagline: 'The Most Spectacular Mini Golf Course in NJ',
    stats: ['18 themed holes', 'Indoor climate-controlled', 'Event-ready space'],
    desc: "A beautifully designed 18-hole indoor miniature golf course with thematic storytelling, competitive scoring, and a family-friendly experience unlike anything else in the tri-state area.",
    bg: 'from-green-900/30 to-dream-black',
    accent: '#2D6A4F',
  },
]

export default function Attractions() {
  const [active, setActive] = useState(ATTRACTIONS[0])

  return (
    <section
      id="attractions"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      {/* Background color transition layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className={`absolute inset-0 bg-gradient-to-br ${active.bg} pointer-events-none`}
        />
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-24 flex flex-col h-full">
        {/* Header */}
        <SectionReveal className="mb-14">
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-3">
            Attractions
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-white">
            Entertainment at<br />a Global Scale
          </h2>
        </SectionReveal>

        {/* Main layout */}
        <div className="flex flex-col lg:flex-row gap-10 flex-1">
          {/* Left tab list */}
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0 min-w-[220px]">
            {ATTRACTIONS.map((a) => (
              <button
                key={a.id}
                onClick={() => setActive(a)}
                className={`flex items-center gap-3 px-5 py-4 rounded-xl text-left transition-all duration-300 whitespace-nowrap lg:whitespace-normal shrink-0 ${
                  active.id === a.id
                    ? 'bg-white/10 border border-white/20'
                    : 'border border-transparent hover:bg-white/5'
                }`}
              >
                <span className="text-2xl">{a.icon}</span>
                <span
                  className={`font-body text-sm transition-colors ${
                    active.id === a.id ? 'text-white' : 'text-white/50'
                  }`}
                >
                  {a.name}
                </span>
                {active.id === a.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="hidden lg:block w-1 h-1 rounded-full ml-auto shrink-0"
                    style={{ backgroundColor: active.accent }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                {/* Name */}
                <p
                  className="font-stat text-6xl sm:text-8xl leading-none mb-3"
                  style={{ color: active.accent }}
                >
                  {active.name.toUpperCase()}
                </p>

                {/* Tagline */}
                <p className="font-display text-xl sm:text-2xl text-white/80 italic mb-8">
                  "{active.tagline}"
                </p>

                {/* Stats badges */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {active.stats.map((s) => (
                    <span
                      key={s}
                      className="px-4 py-2 rounded-full text-xs font-body tracking-widest uppercase border"
                      style={{ color: active.accent, borderColor: `${active.accent}40` }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-white/60 font-body text-lg leading-relaxed max-w-2xl mb-10">
                  {active.desc}
                </p>

                {/* Gradient image card */}
                <div
                  className="rounded-2xl h-48 sm:h-64 flex items-center justify-center text-7xl"
                  style={{
                    background: `linear-gradient(135deg, ${active.accent}18 0%, transparent 100%)`,
                    border: `1px solid ${active.accent}25`,
                  }}
                >
                  <motion.span
                    key={active.id + '-icon'}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {active.icon}
                  </motion.span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

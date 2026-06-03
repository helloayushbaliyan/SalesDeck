'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import TiltCard from './ui/TiltCard'

const ATTRACTIONS = [
  {
    id: 'nickelodeon',
    icon: '🎢',
    name: 'Nickelodeon Universe',
    tagline: "America's Largest Indoor Theme Park",
    stats: ['35+ rides & attractions', '8-story indoor park', '3M+ sq ft entertainment zone'],
    desc: "An epic, multi-story theme park packed with Nickelodeon's most iconic characters. From heart-pounding roller coasters to family-friendly adventures — there is nothing like this indoors, anywhere in America.",
    bg: 'from-orange-950/20 to-dream-black',
    accent: '#FF6B35',
  },
  {
    id: 'dreamworks',
    icon: '💧',
    name: 'DreamWorks Water Park',
    tagline: "North America's Largest Indoor Water Park",
    stats: ['15+ water attractions', '532,000 sq ft', 'Year-round 84°F'],
    desc: "DreamWorks characters come to life in the world's most spectacular indoor water park. Open 365 days a year at a perfect 84°F — regardless of what's happening outside.",
    bg: 'from-blue-950/20 to-dream-black',
    accent: '#00B4D8',
  },
  {
    id: 'bigsnow',
    icon: '🎿',
    name: 'Big SNOW',
    tagline: "America's First Indoor Real-Snow Ski Slope",
    stats: ['Real snow, year-round', '1,000 ft main run', "World's largest indoor slope"],
    desc: "The first and only indoor real-snow ski and snowboard destination in North America. Beginner to advanced terrain, ski school, equipment rentals — skiing reimagined for a new generation.",
    bg: 'from-sky-950/20 to-dream-black',
    accent: '#E8F4FD',
  },
  {
    id: 'ice',
    icon: '⛸️',
    name: 'Ice Skating Rink',
    tagline: 'Year-Round Winter Wonderland',
    stats: ['Olympic-size rink', 'Year-round skating', 'Skating school on-site'],
    desc: "A full-size Olympic rink open every single day of the year. Whether you are a seasoned skater or just starting out, the American Dream rink delivers magic on ice — no matter the season.",
    bg: 'from-cyan-950/15 to-dream-black',
    accent: '#A8DADC',
  },
  {
    id: 'mirror',
    icon: '🎭',
    name: 'Mirror Maze & Arcade',
    tagline: 'Get Lost in a World of Illusions',
    stats: ['Infinity mirror maze', '200+ arcade games', 'VR experiences'],
    desc: "An immersive mirror maze meets a state-of-the-art arcade. Perfect for families, date nights, and group outings — with VR experiences, laser tag, and competitive gaming.",
    bg: 'from-purple-950/15 to-dream-black',
    accent: '#7B2FBE',
  },
  {
    id: 'golf',
    icon: '⛳',
    name: 'Miniature Golf',
    tagline: 'The Most Spectacular Mini Golf Course in NJ',
    stats: ['18 themed holes', 'Indoor climate-controlled', 'Event-ready space'],
    desc: "A beautifully designed 18-hole indoor miniature golf course with thematic storytelling, competitive scoring, and a family-friendly experience unlike anything else in the tri-state area.",
    bg: 'from-green-950/15 to-dream-black',
    accent: '#2D6A4F',
  },
]

export default function Attractions({ prospect }) {
  const containerRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  // Detect window width
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Hook scroll for horizontal scroll on desktop
  const { scrollYProgress } = useScroll({
    target: isMobile ? null : containerRef,
    offset: ['start start', 'end end'],
  })

  // Horizontal translation track
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ['0vw', `-${(ATTRACTIONS.length - 1) * 100}vw`],
  )

  // Track active slide index
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      Math.floor(latest * ATTRACTIONS.length),
      ATTRACTIONS.length - 1,
    )
    if (idx !== activeIndex) {
      setActiveIndex(idx)
    }
  })

  // Progress bar percentage
  const progressPercent = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  if (isMobile) {
    return (
      <section id="attractions" className="bg-dream-black py-20 px-6">
        <div className="max-w-3xl mx-auto space-y-16">
          <div>
            <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-3">
              Attractions
            </p>
            <h2 className="font-display text-4xl font-bold text-white section-title">
              Entertainment at<br />a Global Scale
            </h2>
          </div>

          <div className="space-y-8">
            {ATTRACTIONS.map((a) => (
              <div
                key={a.id}
                className="relative rounded-2xl overflow-hidden border bg-dream-card p-8 flex flex-col justify-between"
                style={{ borderColor: `${a.accent}20` }}
              >
                {/* Accent glow corner */}
                <div
                  className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-xl opacity-20 pointer-events-none"
                  style={{ backgroundColor: a.accent }}
                />

                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3
                      className="font-stat text-3xl tracking-widest"
                      style={{ color: a.accent }}
                    >
                      {a.name.toUpperCase()}
                    </h3>
                    <p className="font-display text-sm text-white/50 italic mt-1">
                      "{a.tagline}"
                    </p>
                  </div>
                  <span className="text-4xl">{a.icon}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {a.stats.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-full text-[10px] tracking-wider border text-white/60 font-body"
                      style={{ borderColor: `${a.accent}30` }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <p className="text-white/65 font-body text-sm leading-relaxed mb-6">
                  {a.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Desktop horizontal scroll container
  return (
    <div
      ref={containerRef}
      id="attractions"
      className="relative"
      style={{ height: `${ATTRACTIONS.length * 90}vh` }}
    >
      <div className="sticky top-0 h-screen w-screen overflow-hidden bg-dream-black flex items-center">
        {/* Persistent Section Header */}
        <div className="absolute top-12 left-12 z-20 pointer-events-none">
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-2">
            Attractions
          </p>
          <h2 className="font-display text-3xl font-bold text-white uppercase tracking-wider">
            Entertainment at a Global Scale
          </h2>
        </div>

        {/* Horizontal moving track */}
        <motion.div style={{ x }} className="flex h-full w-fit">
          {ATTRACTIONS.map((a, idx) => (
            <div
              key={a.id}
              className="w-screen h-screen flex-shrink-0 flex items-center justify-center px-24 pt-24 pb-20 relative bg-gradient-to-br from-dream-black to-dream-black"
            >
              {/* Radial background glow custom for each slide */}
              <div className="absolute inset-0 pointer-events-none z-0">
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px] opacity-15"
                  style={{ backgroundColor: a.accent }}
                />
              </div>

              {/* Slide Layout */}
              <div className="relative z-10 grid grid-cols-12 gap-12 w-full max-w-7xl mx-auto items-center">
                {/* Text column (7 cols) */}
                <div className="col-span-7 flex flex-col justify-center">
                  <p
                    className="font-stat text-7xl lg:text-8xl leading-none mb-3"
                    style={{ color: a.accent }}
                  >
                    {a.name.toUpperCase()}
                  </p>

                  <p className="font-display text-xl lg:text-2xl text-white/80 italic mb-8">
                    "{a.tagline}"
                  </p>

                  {/* Stats Badges */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    {a.stats.map((s) => (
                      <span
                        key={s}
                        className="px-4 py-2 rounded-full text-xs font-body tracking-widest uppercase border"
                        style={{
                          color: a.accent,
                          borderColor: `${a.accent}40`,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <p className="text-white/60 font-body text-base lg:text-lg leading-relaxed max-w-2xl">
                    {a.desc}
                  </p>
                </div>

                {/* Graphic column (5 cols) */}
                <div className="col-span-5 flex items-center justify-center">
                  <TiltCard
                    className="w-80 h-80 rounded-2xl"
                    intensity={15}
                  >
                    <div
                      className="w-full h-full rounded-2xl flex flex-col items-center justify-center border bg-dream-card relative overflow-hidden group shadow-[0_10px_50px_rgba(0,0,0,0.8)]"
                      style={{ borderColor: `${a.accent}20` }}
                    >
                      {/* Inner subtle glow */}
                      <div
                        className="absolute inset-0 opacity-10 bg-radial-gradient from-transparent to-black"
                        style={{
                          background: `radial-gradient(circle, ${a.accent}25 0%, transparent 80%)`,
                        }}
                      />

                      {/* Giant Floating Icon */}
                      <motion.div
                        className="text-9xl relative z-10"
                        animate={{
                          y: [0, -15, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        {a.icon}
                      </motion.div>

                      {/* Corner subtle watermark */}
                      <div className="absolute bottom-4 font-stat text-xs uppercase tracking-widest text-white/20">
                        American Dream
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Progress Bar + Navigation at the bottom */}
        <div className="absolute bottom-12 left-12 right-12 z-20 flex items-center justify-between gap-6">
          <div className="flex gap-4">
            {ATTRACTIONS.map((attraction, idx) => (
              <button
                key={attraction.id}
                onClick={() => {
                  if (containerRef.current) {
                    const rect = containerRef.current.getBoundingClientRect()
                    const start = window.scrollY + rect.top
                    const totalHeight = rect.height - window.innerHeight
                    const targetScroll =
                      start + (idx / (ATTRACTIONS.length - 1)) * totalHeight
                    window.scrollTo({
                      top: targetScroll,
                      behavior: 'smooth',
                    })
                  }
                }}
                className="font-stat text-sm tracking-wider transition-colors duration-300 hover:text-gold"
                style={{
                  color:
                    activeIndex === idx
                      ? '#C9A84C'
                      : 'rgba(255,255,255,0.3)',
                }}
              >
                0{idx + 1}
              </button>
            ))}
          </div>

          <div className="h-[2px] flex-1 bg-white/10 relative rounded-full overflow-hidden mx-8 max-w-md">
            <motion.div
              className="absolute left-0 top-0 bottom-0 bg-gold"
              style={{ width: progressPercent }}
            />
          </div>

          <div className="text-white/40 font-body text-xs tracking-widest uppercase animate-pulse">
            Scroll to Navigate →
          </div>
        </div>
      </div>
    </div>
  )
}

import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// ── Agrega aquí los shortcodes de todos tus reels de Instagram ──────────────
const REEL_IDS = [
  'DZ9CjHeOQzf',
  'DZVly8fy6xg',
  'DXVC1fPSgCT',
  'DZx4XIySQ74',
  'DZoXcsNOa-j',
  'DYf2JiKShqz',
  'DYJBdolOMAx',
  'DXqQ7LyO8Nm',
  'DWxmdAfuwx7',
  'DWxS2_ROR5A',
  'DWssGI4O-Is',
  'DV4gwnGjkLj',
]
// ─────────────────────────────────────────────────────────────────────────────

function ReelCard({ id }) {
  return (
    <div className="relative w-full aspect-9/16 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-xl">
      <iframe
        src={`https://www.instagram.com/reel/${id}/embed/`}
        className="absolute inset-0 w-full h-full border-0"
        allowTransparency={true}
        allow="encrypted-media; autoplay; clipboard-write"
        loading="lazy"
        title={`Reel ${id}`}
      />
    </div>
  )
}

export default function Pricing() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const activeRef = useRef(0)

  useEffect(() => { activeRef.current = active }, [active])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -60])

  // Track visible slide via IntersectionObserver
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = Array.from(track.children).indexOf(entry.target)
            if (i !== -1) setActive(i)
          }
        })
      },
      { root: track, threshold: 0.55 }
    )
    Array.from(track.children).forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [])

  const goTo = useCallback((i) => {
    const track = trackRef.current
    if (!track) return
    const card = track.children[i]
    if (!card) return
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' })
    setActive(i)
  }, [])

  // Autoplay: avanza cada 3.5 s, se pausa al hover
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      const next = (activeRef.current + 1) % REEL_IDS.length
      goTo(next)
    }, 3500)
    return () => clearInterval(id)
  }, [paused, goTo])

  const prev = () => goTo(Math.max(0, active - 1))
  const next = () => goTo(Math.min(REEL_IDS.length - 1, active + 1))

  return (
    <section
      ref={sectionRef}
      id="en-accion"
      className="py-24 relative overflow-hidden bg-slate-950"
    >
      {/* Glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      />

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        style={{ opacity, y }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-xs font-bold tracking-widest text-primary uppercase mb-4 px-3 py-1 rounded-full border border-primary/20 bg-primary/10">
            En Acción
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ve cómo <span className="text-cyber-gradient">trabajamos</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Proceso real, resultados reales. Mira nuestro trabajo en Instagram.
          </p>
        </motion.div>

        {/* Carousel track */}
        <div className="relative">
          <div
            ref={trackRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {REEL_IDS.map((id, i) => (
              <motion.div
                key={id}
                className="snap-center shrink-0 w-[90vw] sm:w-[70vw] md:w-[55vw] lg:w-[calc(33.333%-0.75rem)]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.12, duration: 0.55 }}
              >
                <ReelCard id={id} />
              </motion.div>
            ))}
          </div>

          {/* Fade edges */}
          <div className="absolute left-0 top-0 h-full w-12 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none" />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <motion.button
            onClick={prev}
            disabled={active === 0}
            className="w-11 h-11 rounded-full border border-slate-700 bg-slate-800/60 flex items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-colors duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="material-icons text-lg">arrow_back</span>
          </motion.button>

          {/* Dots */}
          <div className="flex gap-2">
            {REEL_IDS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active
                    ? 'w-6 bg-primary'
                    : 'w-1.5 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          <motion.button
            onClick={next}
            disabled={active === REEL_IDS.length - 1}
            className="w-11 h-11 rounded-full border border-slate-700 bg-slate-800/60 flex items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-colors duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="material-icons text-lg">arrow_forward</span>
          </motion.button>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <a
            href="https://www.instagram.com/kodex.agency/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-primary transition-colors border border-slate-700 hover:border-primary/40 px-5 py-2.5 rounded-full"
          >
            <span className="material-icons text-base">open_in_new</span>
            Ver más en Instagram
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

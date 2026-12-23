import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import BlurText from './BlurText'

const steps = [
  {
    number: '01',
    icon: 'search',
    title: 'Diagnóstico y estrategia',
    description:
      'Mapeamos tu operación para detectar dónde el software te ahorra tiempo o te trae más clientes, y definimos qué construir primero.',
    color: '#21d9ed',
  },
  {
    number: '02',
    icon: 'draw',
    title: 'Prototipo interactivo',
    description:
      'Validamos el diseño y el flujo contigo antes de escribir código, para que sea fácil de usar para tus clientes y tu equipo.',
    color: '#7c3aed',
  },
  {
    number: '03',
    icon: 'hub',
    title: 'Desarrollo e integración',
    description:
      'Construimos la plataforma y la conectamos con tus herramientas: WhatsApp, CRM, pagos, hojas de cálculo y facturación.',
    color: '#f59e0b',
  },
  {
    number: '04',
    icon: 'rocket_launch',
    title: 'Lanzamiento y acompañamiento',
    description:
      'Ponemos todo en marcha, capacitamos a tu equipo y seguimos los resultados para mejorar mes a mes.',
    color: '#10b981',
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: 'easeOut' },
  }),
}

export default function Process() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -50])

  return (
    <section
      ref={containerRef}
      id="proceso"
      className="py-24 lg:py-32 bg-background-dark border-t border-slate-800 relative overflow-hidden"
    >
      {/* Glow de fondo */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[140px] opacity-[0.03] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-600 rounded-full blur-[140px] opacity-[0.04] pointer-events-none" />

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ opacity, y }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-xs font-bold tracking-widest text-primary uppercase mb-4 px-3 py-1 rounded-full border border-primary/20 bg-primary/10">
            Metodología
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Cómo trabajamos <span className="text-cyber-gradient">contigo</span>
          </h2>
          <BlurText
            text="Cuatro pasos claros, de la primera conversación al lanzamiento. Sabes en todo momento qué sigue y cuándo."
            delay={30}
            animateBy="words"
            direction="bottom"
            stepDuration={0.3}
            className="text-slate-400 text-lg max-w-2xl mx-auto justify-center"
          />
        </motion.div>

        {/* Pasos visibles a la vez */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.li
              key={step.number}
              className="relative rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-7"
              variants={fadeInUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <span
                className="text-xs font-bold tracking-widest uppercase mb-4 block"
                style={{ color: step.color }}
              >
                Paso {step.number}
              </span>
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${step.color}18`, border: `1px solid ${step.color}40` }}
              >
                <span className="material-icons text-2xl" style={{ color: step.color }}>
                  {step.icon}
                </span>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </section>
  )
}

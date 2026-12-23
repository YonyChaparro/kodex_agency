import { motion } from 'framer-motion'
import BlurText from './BlurText'

// Servicios agrupados por el problema que resuelven, no por el formato del entregable.
const services = [
  {
    icon: 'person_search',
    title: 'Sitios que generan clientes',
    before: 'Landing pages y sitios web',
    description:
      'Tu sitio deja de ser un folleto digital: capta datos de contacto, resuelve las dudas frecuentes y lleva a cada visitante a WhatsApp o a una reunión.',
    color: '#21d9ed',
  },
  {
    icon: 'request_quote',
    title: 'Tiendas y cotizadores en línea',
    before: 'E-commerce',
    description:
      'Tus clientes calculan precios en tiempo real y compran sin esperar a que alguien les responda. Pagos en línea incluidos.',
    color: '#a78bfa',
  },
  {
    icon: 'hub',
    title: 'Software a medida y automatización',
    before: 'Aplicaciones web',
    description:
      'Conectamos WhatsApp, CRM, hojas de cálculo y facturación para que tu equipo deje de pasar datos a mano y cometa menos errores.',
    color: '#f59e0b',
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

export default function Services() {
  return (
    <section id="servicios" className="py-24 lg:py-32 bg-background-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-xs font-bold tracking-widest text-primary uppercase mb-4 px-3 py-1 rounded-full border border-primary/20 bg-primary/10">
            Soluciones
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Qué resolvemos <span className="text-cyber-gradient">en tu negocio</span>
          </h2>
          <BlurText
            text="Más clientes, respuestas más rápidas y menos tareas repetitivas. Elige por el problema que tienes hoy."
            delay={35}
            animateBy="words"
            direction="bottom"
            stepDuration={0.3}
            className="text-slate-400 text-lg max-w-2xl mx-auto justify-center"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              className="relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-8"
              variants={fadeInUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{ background: `${service.color}18`, border: `1px solid ${service.color}30` }}
              >
                <span className="material-icons text-2xl" style={{ color: service.color }}>
                  {service.icon}
                </span>
              </div>
              <h3 className="text-white font-bold text-xl mb-3">{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">{service.description}</p>
              <span className="text-xs text-slate-500">{service.before}</span>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a className="btn-primary inline-flex" href="#contacto">
            Contarnos tu caso
            <span className="material-icons ml-2 text-lg">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  )
}

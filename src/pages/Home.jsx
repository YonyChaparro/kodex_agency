import { lazy, Suspense } from 'react'
import { Hero, SEO, Loader } from '../components'

const Services = lazy(() => import('../components/Services'))
const WhyKodex = lazy(() => import('../components/WhyKodex'))
const Process = lazy(() => import('../components/Process'))
const Pricing = lazy(() => import('../components/Pricing'))
const Portfolio = lazy(() => import('../components/Portfolio'))
const Contact = lazy(() => import('../components/Contact'))

export default function Home() {
    return (
        <>
            <SEO
                title="Software a medida que automatiza tu negocio"
                description="Sitios web, tiendas en línea, cotizadores y software a medida para empresas en Bogotá y LATAM. Captamos clientes, automatizamos tareas manuales y conectamos tus herramientas."
            />
            <Hero />
            <Suspense fallback={<Loader />}>
                <Services />
                <WhyKodex />
                <Process />
                <Pricing />
                <Portfolio />
                <Contact />
            </Suspense>
        </>
    )
}

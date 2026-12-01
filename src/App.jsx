import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Catalogo from './components/Catalogo'
import Proceso from './components/Proceso'
import Cotizador from './components/Cotizador'
import Portfolio from './components/Portfolio'
import TechStack from './components/TechStack'
import Testimonials from './components/Testimonials'
import AboutMe from './components/AboutMe'
import Coverage from './components/Coverage'
import FAQ from './components/FAQ'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />

      <main>
        {/* 1. Gancho + números */}
        <Hero />

        {/* 2. Qué hacemos: software y 3D */}
        <Services />
        <Catalogo />
        <Proceso />
        <Cotizador />

        {/* 3. Prueba */}
        <TechStack />
        <Portfolio />
        <Testimonials />

        {/* 4. Quiénes somos y dónde llegamos */}
        <AboutMe />
        <Coverage />

        {/* 5. Dudas y contacto */}
        <FAQ />
        <ContactForm />
      </main>

      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  )
}

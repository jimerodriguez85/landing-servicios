import { useState } from 'react'
import SplashScreen from './components/SplashScreen'
import Particles from './components/Particles'
import NeonCursor from './components/NeonCursor'
import ThemeToggle from './components/ThemeToggle'
import Hero from './components/Hero'
import Services from './components/Services'
import Catalogo from './components/Catalogo'
import Proceso from './components/Proceso'
import Cotizador from './components/Cotizador'
import FAQ from './components/FAQ'
import Portfolio from './components/Portfolio'
import Stats from './components/Stats'
import TechStack from './components/TechStack'
import Testimonials from './components/Testimonials'
import AboutMe from './components/AboutMe'
import Coverage from './components/Coverage'
import ContactForm from './components/ContactForm'
import WhatsAppButton from './components/WhatsAppButton'
import Chatbot from './components/Chatbot'
import EasterEgg from './components/EasterEgg'
import Footer from './components/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <SplashScreen onComplete={() => setLoaded(true)} />

      <div className={`relative ${loaded ? '' : 'invisible'}`}>
        <Particles />
        <NeonCursor />
        <ThemeToggle />
        <EasterEgg />

        {/* 1. Gancho */}
        <Hero />

        {/* 2. Qué hacemos */}
        <Services />
        <Catalogo />
        <Proceso />
        <Cotizador />

        {/* 3. Prueba: trabajos reales + números + tecnología + voz de clientes */}
        <Portfolio />
        <Stats />
        <TechStack />
        <Testimonials />

        {/* 4. Quiénes somos y dónde llegamos */}
        <AboutMe />
        <Coverage />

        {/* 5. Contacto */}
        <FAQ />
        <ContactForm />
        <Footer />

        <WhatsAppButton />
        <Chatbot />
      </div>
    </>
  )
}

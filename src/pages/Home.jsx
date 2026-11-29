import { useEffect } from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Services from "../components/Services"
import Work from "../components/Work"
import TechDiagnostic from "../components/TechDiagnostic"
import Process from "../components/Process"
import Faq from "../components/Faq"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
import MobileCTA from "../components/MobileCTA"
import { watchActiveSection, watchReveals } from "../lib/scroll"

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0)
    const stopActive = watchActiveSection()
    const stopReveals = watchReveals()
    return () => {
      stopActive()
      stopReveals()
    }
  }, [])

  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-[80] rounded-full bg-ink px-5 py-3 font-medium text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Services />
        <Work />
        <TechDiagnostic />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCTA />
    </>
  )
}

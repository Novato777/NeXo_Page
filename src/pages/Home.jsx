import { useEffect } from "react"
import Lenis from "lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Services from "../components/services/Services"
import TechDiagnostic from "../components/TechDiagnostic"
import Process from "../components/Process"
import Showcase from "../components/Showcase"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
import MobileCTA from "../components/MobileCTA"
import { REDUCED_QUERY, scrollToSection, setLenis, updateActiveSection } from "../lib/scroll"

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0)
    const reduce = window.matchMedia(REDUCED_QUERY).matches

    // Scroll suave (Lenis) sincronizado con GSAP. Se omite con movimiento reducido.
    let lenis = null
    const tick = (t) => lenis.raf(t * 1000)
    if (!reduce) {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true })
      setLenis(lenis)
      lenis.on("scroll", ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
    }

    // Sección activa para la navegación
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(updateActiveSection)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    onScroll()

    // Todos los enlaces #ancla (barra, menú, footer, botones) pasan por aquí,
    // porque los servicios se recorren en horizontal en escritorio.
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
      const id = decodeURIComponent(a.getAttribute("href").slice(1))
      const target = id && document.getElementById(id)
      if (!target) return
      e.preventDefault()
      scrollToSection(id)
      // Mueve el foco al destino (lectores de pantalla y teclado)
      if (id !== "inicio") {
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1")
        target.focus({ preventScroll: true })
      }
    }
    document.addEventListener("click", onClick)

    // Fuentes, imágenes o bloques que se despliegan (p. ej. el diagnóstico)
    // cambian medidas: recalcula los recorridos.
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener("load", refresh)
    let lastHeight = 0
    let refreshTimer = 0
    const ro = new ResizeObserver(([entry]) => {
      const h = Math.round(entry.contentRect.height)
      if (Math.abs(h - lastHeight) < 2) return
      lastHeight = h
      clearTimeout(refreshTimer)
      refreshTimer = setTimeout(refresh, 250)
    })
    const main = document.getElementById("contenido")
    if (main) ro.observe(main)

    return () => {
      ro.disconnect()
      clearTimeout(refreshTimer)
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      window.removeEventListener("load", refresh)
      document.removeEventListener("click", onClick)
      if (lenis) {
        gsap.ticker.remove(tick)
        lenis.destroy()
        setLenis(null)
      }
    }
  }, [])

  return (
    <div className="bg-void">
      <a
        href="#contenido"
        className="sr-only z-[80] rounded-full bg-snow px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Services />
        <TechDiagnostic />
        <Process />
        <Showcase />
        <Contact />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  )
}

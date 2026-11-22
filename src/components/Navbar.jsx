import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import NexoMark from "./NexoMark"
import { site, whatsappLink } from "../data/site"
import { WhatsAppIcon, MenuIcon, CloseIcon, MailIcon, MapPinIcon } from "./Icons"
import { lockScroll, useActiveSection } from "../lib/scroll"

const links = [
  { id: "servicios", label: "Servicios", hint: "Software, web y automatización" },
  { id: "servicio-tecnico", label: "Servicio técnico", hint: "Computadores e impresoras" },
  { id: "proceso", label: "Proceso", hint: "Cómo trabajamos contigo" },
  { id: "portafolio", label: "Proyectos", hint: "Sistemas en funcionamiento" },
  { id: "contacto", label: "Contacto", hint: "Cuéntanos tu proyecto" },
]

export function Wordmark({ className = "" }) {
  return (
    <span translate="no" className={`font-[780] tracking-[-0.03em] [font-stretch:118%] ${className}`}>
      Ne<span className="text-gradient">X</span>o
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Menú móvil                                                          */
/* ------------------------------------------------------------------ */

function MobileMenu({ open, onClose, onNavigate, returnFocusRef, restoreFocus }) {
  const [phase, setPhase] = useState("closed") // closed | enter | open | closing
  const panelRef = useRef(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    if (open) {
      wasOpen.current = true
      lockScroll(true)
      setPhase("enter")
      // Dos frames: primero se pinta cerrado y luego se anima la apertura.
      let r2
      const r1 = requestAnimationFrame(() => {
        r2 = requestAnimationFrame(() => setPhase("open"))
      })
      return () => {
        cancelAnimationFrame(r1)
        cancelAnimationFrame(r2)
      }
    }
    if (!wasOpen.current) return
    wasOpen.current = false
    lockScroll(false)
    setPhase("closing")
    const t = setTimeout(() => {
      setPhase("closed")
      if (restoreFocus.current) returnFocusRef.current?.focus()
    }, 420)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Foco inicial, trampa de foco y Escape
  useEffect(() => {
    if (phase !== "open") return
    const panel = panelRef.current
    const focusables = () => [...panel.querySelectorAll("a[href], button:not([disabled])")]
    requestAnimationFrame(() => focusables()[1]?.focus())
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== "Tab") return
      const list = focusables()
      const first = list[0]
      const last = list[list.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [phase, onClose])

  if (phase === "closed") return null

  return (
    <div
      ref={panelRef}
      id="menu-movil"
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      data-state={phase}
      className="mobile-menu fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-void lg:hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-electric/25 blur-[90px]" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-iris/15 blur-[110px]" />
        <div className="dot-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]" />
      </div>

      <div className="wrap relative flex items-center justify-between pt-3">
        <a href="#inicio" onClick={onNavigate} className="flex h-14 items-center gap-2.5 rounded-full pl-2">
          <NexoMark className="h-7 w-auto" />
          <Wordmark className="text-[1.35rem] text-snow" />
          <span className="sr-only">, ir al inicio</span>
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar menú"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-snow"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Secciones" className="wrap relative mt-6 flex-1">
        <ul className="flex flex-col">
          {links.map((l, i) => (
            <li key={l.id} className="menu-item border-b border-white/[0.07]" style={{ "--i": i }}>
              <a href={`#${l.id}`} onClick={onNavigate} className="group flex items-center justify-between gap-4 py-4">
                <span>
                  <span className="block text-[2rem] font-[720] leading-tight tracking-[-0.03em] text-snow [font-stretch:112%]">
                    {l.label}
                  </span>
                  <span className="mt-0.5 block text-[0.95rem] text-haze">{l.hint}</span>
                </span>
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal/60 transition-transform group-active:scale-150" />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap menu-item relative pb-[max(28px,env(safe-area-inset-bottom))] pt-8" style={{ "--i": links.length }}>
        <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary w-full">
          <WhatsAppIcon className="h-5 w-5" />
          Cotizar por WhatsApp
        </a>
        <div className="mt-5 flex flex-col gap-2 text-[0.95rem] text-haze">
          <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-2.5">
            <MailIcon className="h-[18px] w-[18px] text-signal" />
            <span className="truncate">{site.email}</span>
          </a>
          <span className="inline-flex items-center gap-2.5">
            <MapPinIcon className="h-[18px] w-[18px] text-signal" />
            {site.location}
          </span>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Barra superior                                                      */
/* ------------------------------------------------------------------ */

export default function Navbar() {
  const active = useActiveSection()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const listRef = useRef(null)
  const indicatorRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Indicador que se desliza hasta el enlace activo
  const placeIndicator = useCallback(() => {
    const list = listRef.current
    const ind = indicatorRef.current
    if (!list || !ind) return
    const link = list.querySelector(`[data-id="${active}"]`)
    if (!link) {
      ind.style.opacity = "0"
      return
    }
    const lr = link.getBoundingClientRect()
    const ur = list.getBoundingClientRect()
    ind.style.opacity = "1"
    ind.style.width = `${lr.width}px`
    ind.style.transform = `translateX(${lr.left - ur.left}px)`
  }, [active])

  useLayoutEffect(() => {
    placeIndicator()
    window.addEventListener("resize", placeIndicator)
    document.fonts?.ready.then(placeIndicator)
    return () => window.removeEventListener("resize", placeIndicator)
  }, [placeIndicator])

  // Al cerrar con Esc o con la X el foco vuelve al botón; al navegar, va a la sección.
  const restoreFocus = useRef(true)
  const closeMenu = useCallback(() => {
    restoreFocus.current = true
    setMenuOpen(false)
  }, [])
  const navigateFromMenu = useCallback(() => {
    restoreFocus.current = false
    setMenuOpen(false)
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="wrap pt-3">
          <div
            className={`flex h-14 items-center justify-between gap-4 rounded-full border pl-3 pr-1.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
              scrolled
                ? "border-white/[0.09] bg-[#070b15]/80 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
                : "border-transparent bg-transparent"
            }`}
          >
            <a href="#inicio" className="flex h-11 items-center gap-2.5 rounded-full pr-2">
              <NexoMark className="h-7 w-auto" />
              <Wordmark className="text-[1.35rem] text-snow" />
              <span className="sr-only">, ir al inicio</span>
            </a>

            <nav aria-label="Secciones" className="hidden lg:block">
              <ul ref={listRef} className="relative flex items-center">
                <li
                  ref={indicatorRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-full rounded-full bg-white/[0.08] opacity-0 transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                {links.map((l) => (
                  <li key={l.id} className="relative">
                    <a
                      data-id={l.id}
                      href={`#${l.id}`}
                      aria-current={active === l.id ? "location" : undefined}
                      className={`block rounded-full px-4 py-2.5 text-[0.95rem] font-medium transition-colors ${
                        active === l.id ? "text-snow" : "text-haze hover:text-snow"
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary hidden min-h-11 px-5 text-[0.95rem] sm:inline-flex">
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                Cotizar proyecto
              </a>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-controls="menu-movil"
                aria-label="Abrir menú"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-snow transition-colors hover:bg-white/10 lg:hidden"
              >
                <MenuIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        onNavigate={navigateFromMenu}
        returnFocusRef={menuButtonRef}
        restoreFocus={restoreFocus}
      />
    </>
  )
}

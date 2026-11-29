import { useEffect, useRef, useState } from "react"
import NexoMark from "./NexoMark"
import { site, whatsappLink } from "../data/site"
import { WhatsAppIcon, MenuIcon, CloseIcon, ArrowUpRightIcon } from "./Icons"
import { lockScroll, useActiveSection } from "../lib/scroll"
import { useBusinessStatus } from "../lib/hours"

const links = [
  { id: "servicios", label: "Servicios" },
  { id: "portafolio", label: "Proyectos" },
  { id: "servicio-tecnico", label: "Servicio técnico" },
  { id: "proceso", label: "Proceso" },
  { id: "contacto", label: "Contacto" },
]

export function Wordmark({ className = "" }) {
  return (
    <span translate="no" className={`inline-flex items-center gap-2 ${className}`}>
      <NexoMark className="h-[1.05em] w-auto" strokeWidth={14} />
      <span className="font-display font-[700] tracking-[-0.04em] [font-variation-settings:'opsz'_48,'wdth'_85]">
        Ne<span className="text-signal">X</span>o
      </span>
    </span>
  )
}

export function OpenStatus({ dark = false, className = "" }) {
  const { isOpen, time } = useBusinessStatus()
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden="true"
        className={`pulse-dot h-2 w-2 rounded-full ${isOpen ? (dark ? "bg-ok-light text-ok-light" : "bg-ok text-ok") : "bg-line-strong text-transparent"}`}
      />
      <span>
        {isOpen ? "Abierto ahora" : "Cerrado ahora"} · {time} en {site.location.split(",")[0]}
      </span>
    </span>
  )
}

function MobileMenu({ open, onClose }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const panel = panelRef.current
    panel?.querySelector("a")?.focus()
    const onKey = (e) => {
      if (e.key === "Escape") onClose()
      if (e.key !== "Tab" || !panel) return
      const f = [...panel.querySelectorAll("a,button")]
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => {
      lockScroll(false)
      document.removeEventListener("keydown", onKey)
    }
  }, [open, onClose])

  return (
    <div
      id="menu-movil"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      inert={!open}
      className={`fixed inset-x-0 bottom-0 top-[64px] z-40 flex flex-col overflow-y-auto bg-coal px-5 pb-8 pt-6 text-chalk transition-[clip-path] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
        open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
      }`}
    >
      <nav aria-label="Secciones">
        <ol>
          {links.map((l, i) => (
            <li key={l.id} className="border-b border-rule">
              <a href={`#${l.id}`} onClick={onClose} className="flex items-baseline gap-4 py-4">
                <span className="t-mono text-ash">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h3 text-[2.1rem]">{l.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-auto grid gap-4 pt-10">
        <OpenStatus dark className="t-mono text-ash" />
        <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-signal w-full">
          <WhatsAppIcon className="h-5 w-5" />
          Escríbenos por WhatsApp
        </a>
      </div>
    </div>
  )
}

export default function Navbar() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const close = useRef(() => setOpen(false)).current

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          open ? "border-rule bg-coal text-chalk" : scrolled ? "border-line bg-paper/90 backdrop-blur-md" : "border-transparent bg-paper"
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <a href="#inicio" onClick={close} aria-label="NeXo, ir al inicio" className="text-[1.5rem]">
            <Wordmark />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => {
                const on = active === l.id
                return (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      aria-current={on ? "true" : undefined}
                      className={`relative inline-flex h-10 items-center rounded-full px-4 text-[0.94rem] transition-colors ${
                        on ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2"
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden xl:block">
              <OpenStatus className="t-mono text-mute" />
            </span>
            <a href="#contacto" className="btn btn-ink hidden min-h-11 px-5 text-[0.92rem] sm:inline-flex">
              Cotizar proyecto
              <ArrowUpRightIcon className="arrow h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-movil"
              className={`flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${open ? "border-rule" : "border-line-strong"}`}
            >
              {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
              <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} />
    </>
  )
}

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { NexoMarkPaths, MarkGradient } from "./NexoMark"
import {
  GlobeIcon,
  CalendarIcon,
  ReceiptIcon,
  BoxIcon,
  ChartIcon,
  WhatsAppIcon,
  PauseIcon,
  PlayIcon,
} from "./Icons"
import { REDUCED_QUERY } from "../lib/scroll"

// El núcleo de NeXo: la marca sobre un chip, conectada por trazos de circuito
// a los módulos de un negocio. Las señales que viajan por los trazos y la
// tarjeta de eventos muestran lo que hace un sistema a medida: conectar y
// automatizar. Coordenadas en un lienzo de 640×640.

const MODULES = [
  { id: "web", label: "Página web", Icon: GlobeIcon, x: 172, y: 150, side: "left", d: "M260 216 V196 L214 150 H172", delay: 0 },
  { id: "agenda", label: "Agenda", Icon: CalendarIcon, x: 468, y: 150, side: "right", d: "M380 216 V196 L426 150 H468", delay: 0.8 },
  { id: "reportes", label: "Reportes", Icon: ChartIcon, x: 160, y: 320, side: "left", d: "M216 320 H160", delay: 1.7 },
  { id: "ventas", label: "Ventas y caja", Icon: ReceiptIcon, x: 480, y: 320, side: "right", d: "M424 320 H480", delay: 0.4 },
  { id: "inventario", label: "Inventario", Icon: BoxIcon, x: 172, y: 490, side: "left", d: "M260 424 V444 L214 490 H172", delay: 1.2 },
  { id: "whatsapp", label: "WhatsApp", Icon: WhatsAppIcon, x: 468, y: 490, side: "right", d: "M380 424 V444 L426 490 H468", delay: 2.1 },
]

const DECOR = [
  { d: "M320 216 V104", via: [320, 104] },
  { d: "M350 216 V188 L374 164 V130", via: [374, 130] },
  { d: "M290 216 V188 L266 164 V130", via: [266, 130] },
  { d: "M320 424 V516", via: [320, 516] },
  { d: "M216 260 H198 L182 244", via: [182, 244] },
  { d: "M216 380 H198 L182 396", via: [182, 396] },
  { d: "M424 260 H442 L458 244", via: [458, 244] },
  { d: "M424 380 H442 L458 396", via: [458, 396] },
]

const PINS = [260, 290, 320, 350, 380]

// Eventos de ejemplo de un sistema a medida (citas, recordatorios, caja,
// inventario y reportes son funciones reales de los sistemas de NeXo).
const EVENTS = {
  web: { title: "Nuevo cliente desde la web", meta: "Solicitud recibida" },
  agenda: { title: "Cita confirmada", meta: "Hoy, 3:30 p. m." },
  whatsapp: { title: "Recordatorio enviado", meta: "Al cliente, por WhatsApp" },
  ventas: { title: "Venta registrada", meta: "La caja se actualizó sola" },
  inventario: { title: "Stock bajo detectado", meta: "Aviso al encargado" },
  reportes: { title: "Reporte del día listo", meta: "Ingresos, gastos y utilidad" },
}
const ORDER = ["web", "agenda", "whatsapp", "ventas", "inventario", "reportes"]
const byId = Object.fromEntries(MODULES.map((m) => [m.id, m]))

const pct = (v) => `${(v / 640) * 100}%`

export default function NexoCore({ bootDelay = 0.35 }) {
  const rootRef = useRef(null)
  const [live, setLive] = useState(false)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(true)
  const [step, setStep] = useState(0)
  const hot = ORDER[step % ORDER.length]
  const event = EVENTS[hot]
  const HotIcon = byId[hot].Icon

  // Secuencia de encendido (una sola vez)
  useLayoutEffect(() => {
    const root = rootRef.current
    const mm = gsap.matchMedia()
    mm.add(REDUCED_QUERY, () => {
      setLive(false)
    })
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root)
      const tl = gsap.timeline({ delay: bootDelay, onComplete: () => setLive(true) })
      tl.from(q(".core-ambient"), { opacity: 0, scale: 0.85, duration: 1.6, ease: "power2.out", transformOrigin: "50% 50%" }, 0)
        .from(q(".core-ring"), { opacity: 0, duration: 1.2, stagger: 0.12, ease: "power2.out" }, 0.1)
        .from(q(".core-chip"), { opacity: 0, scale: 0.86, duration: 1, ease: "expo.out", transformOrigin: "50% 50%" }, 0.2)
        .fromTo(q(".core-mark-path"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, stagger: 0.1, ease: "power2.inOut" }, 0.45)
        .from(q(".core-mark-node"), { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.06, ease: "back.out(2)" }, 1.1)
        .fromTo(q(".core-trace-base"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, stagger: 0.05, ease: "power2.out" }, 1.0)
        .from(q(".core-via"), { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.4, stagger: 0.04, ease: "back.out(2)" }, 1.5)
        .from(q(".core-node"), { opacity: 0, y: 10, duration: 0.6, stagger: 0.07, ease: "expo.out" }, 1.55)
        .from(q(".core-event"), { opacity: 0, y: 16, duration: 0.7, ease: "expo.out" }, 2.0)
    })
    return () => mm.revert()
  }, [bootDelay])

  // Solo anima mientras se ve
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 })
    io.observe(rootRef.current)
    return () => io.disconnect()
  }, [])

  // Recorrido de eventos
  useEffect(() => {
    if (!live || paused || !visible) return
    const t = setInterval(() => setStep((s) => s + 1), 2800)
    return () => clearInterval(t)
  }, [live, paused, visible])

  // Parallax sutil con el puntero (solo mouse/trackpad)
  useEffect(() => {
    const root = rootRef.current
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduce = window.matchMedia(REDUCED_QUERY).matches
    if (!fine || reduce) return
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0
    const tick = () => {
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      root.style.setProperty("--px", cx.toFixed(3))
      root.style.setProperty("--py", cy.toFixed(3))
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(tick) : 0
    }
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2
      ty = (e.clientY / window.innerHeight - 0.5) * 2
      if (!raf) raf = requestAnimationFrame(tick)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  const state = [live && "is-live", paused && "is-paused", !visible && "is-offscreen"].filter(Boolean).join(" ")

  return (
    <div ref={rootRef} className={`core relative mx-auto aspect-square w-full max-w-[680px] select-none ${state}`}>
      <svg
        viewBox="0 0 640 640"
        className="absolute inset-0 h-full w-full overflow-visible"
        role="img"
        aria-label="Ilustración: el núcleo de NeXo conectado con la página web, la agenda, las ventas, el inventario, WhatsApp y los reportes de un negocio."
      >
        <defs>
          <radialGradient id="core-ambient" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#2563eb" stopOpacity="0.34" />
            <stop offset="0.45" stopColor="#1d4ed8" stopOpacity="0.12" />
            <stop offset="1" stopColor="#05070d" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#67e8f9" stopOpacity="0.45" />
            <stop offset="1" stopColor="#67e8f9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="core-chip-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#111c33" />
            <stop offset="1" stopColor="#070c18" />
          </linearGradient>
          <linearGradient id="core-chip-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#67e8f9" stopOpacity="0.85" />
            <stop offset="0.45" stopColor="#2563eb" stopOpacity="0.5" />
            <stop offset="1" stopColor="#7c5cff" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="core-signal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#a5f3fc" />
          </linearGradient>
          <MarkGradient id="core-mark" />
        </defs>

        {/* Capa de fondo: luz ambiental y anillos (parallax inverso) */}
        <g className="core-layer-back">
          <circle className="core-ambient" cx="320" cy="320" r="320" fill="url(#core-ambient)" />
          <circle className="core-ring spin-slow" cx="320" cy="320" r="304" fill="none" stroke="rgba(148,178,230,0.18)" strokeWidth="1" strokeDasharray="2 10" />
          <circle className="core-ring spin-rev" cx="320" cy="320" r="278" fill="none" stroke="rgba(148,178,230,0.16)" strokeWidth="7" strokeDasharray="1 23.26" />
          <circle className="core-ring" cx="320" cy="320" r="246" fill="none" stroke="rgba(148,178,230,0.07)" strokeWidth="1" />
        </g>

        {/* Trazos de circuito */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {DECOR.map((t) => (
            <path key={t.d} className="core-trace-base" pathLength="1" d={t.d} stroke="rgba(120,150,200,0.22)" strokeWidth="1.4" />
          ))}
          {MODULES.map((m) => (
            <path key={m.id} className="core-trace-base" pathLength="1" d={m.d} stroke="rgba(120,160,220,0.38)" strokeWidth="1.8" />
          ))}
          {MODULES.map((m) => (
            <path
              key={`s-${m.id}`}
              className={`trace-signal ${hot === m.id ? "is-hot" : ""}`}
              pathLength="100"
              d={m.d}
              stroke="url(#core-signal)"
              strokeWidth="2.4"
              style={{ "--delay": `${m.delay}s` }}
            />
          ))}
          {DECOR.map((t) => (
            <circle key={`v-${t.d}`} className="core-via" cx={t.via[0]} cy={t.via[1]} r="4.5" fill="#05070d" stroke="rgba(120,150,200,0.5)" strokeWidth="1.4" />
          ))}
          {MODULES.map((m) => (
            <circle key={`e-${m.id}`} className="core-via" cx={m.x} cy={m.y} r="3.2" fill={hot === m.id ? "#67e8f9" : "rgba(120,160,220,0.7)"} />
          ))}
        </g>

        {/* Chip con la marca */}
        <g className="core-chip">
          {PINS.map((p) => (
            <g key={p} stroke="rgba(120,150,200,0.45)" strokeWidth="2.2" strokeLinecap="round">
              <path d={`M${p} 226 V216`} />
              <path d={`M${p} 414 V424`} />
              <path d={`M226 ${p} H216`} />
              <path d={`M414 ${p} H424`} />
            </g>
          ))}
          <rect x="226" y="226" width="188" height="188" rx="30" fill="url(#core-chip-fill)" stroke="url(#core-chip-stroke)" strokeWidth="1.6" />
          <rect x="238" y="238" width="164" height="164" rx="21" fill="none" stroke="rgba(148,178,230,0.1)" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="250" cy="250" r="3" fill="rgba(148,178,230,0.45)" />
          <circle className="glow-breathe" cx="320" cy="322" r="86" fill="url(#core-glow)" />
          <g transform="translate(320 323) scale(0.4)">
            <NexoMarkPaths stroke="url(#core-mark)" strokeWidth={8.5} pathClass="core-mark-path" nodeClass="core-mark-node" />
          </g>
        </g>
      </svg>

      {/* Módulos (chips HTML sobre el lienzo) */}
      <div aria-hidden="true" className="core-layer-front absolute inset-0">
        {MODULES.map((m) => {
          const Icon = m.Icon
          return (
            <div
              key={m.id}
              className="absolute"
              style={{
                left: pct(m.x),
                top: pct(m.y),
                transform: m.side === "left" ? "translate(-100%, -50%)" : "translate(0, -50%)",
              }}
            >
              <div className={`core-node glass flex items-center gap-2 rounded-full p-1.5 text-haze sm:pr-3.5 ${hot === m.id ? "is-hot" : ""}`}>
                <span className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300 ${hot === m.id ? "bg-signal/20 text-signal" : "bg-white/[0.06] text-azure"}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="hidden whitespace-nowrap text-[0.82rem] font-semibold sm:inline">{m.label}</span>
              </div>
            </div>
          )
        })}

        {/* Evento en vivo */}
        <div className="core-event absolute left-1/2 top-[90%] w-[min(86%,330px)] -translate-x-1/2 -translate-y-1/2">
          <div key={step} className="glass event-in flex items-center gap-3 rounded-2xl p-3 pr-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal/15 text-signal">
              <HotIcon className="h-[18px] w-[18px]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.9rem] font-semibold text-snow">{event.title}</span>
              <span className="block truncate text-[0.8rem] text-haze">{event.meta}</span>
            </span>
            <span className="t-mono shrink-0 text-[0.72rem] text-dim">ahora</span>
          </div>
        </div>
      </div>

      {/* Control para pausar el movimiento (WCAG 2.2.2) */}
      {live && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Reanudar animación" : "Pausar animación"}
          className="absolute right-[1%] top-[1%] flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-haze backdrop-blur transition-colors hover:border-signal/40 hover:text-snow"
        >
          {paused ? <PlayIcon className="h-4 w-4" /> : <PauseIcon className="h-4 w-4" />}
        </button>
      )}
    </div>
  )
}

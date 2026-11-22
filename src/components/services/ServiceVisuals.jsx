// Ilustraciones de cada servicio (decorativas, aria-hidden).
// Se construyen con HTML/SVG para que pesen poco y se adapten al tamaño de
// su contenedor (container queries de Tailwind: @container / @md: / @lg: …).
// Las animaciones arrancan cuando el panel entra en pantalla (.viz.is-live).

import { useEffect, useRef, useState } from "react"
import NexoMark from "../NexoMark"
import {
  WhatsAppIcon,
  DatabaseIcon,
  BoxIcon,
  SendIcon,
  CardIcon,
  MailIcon,
  TableIcon,
  BracesIcon,
  CheckIcon,
  CalendarIcon,
  ChartIcon,
  ReceiptIcon,
  GlobeIcon,
} from "../Icons"

const Bar = ({ className = "" }) => <span className={`block rounded-full bg-white/10 ${className}`} />

/* ------------------------------------------------------------------ */
/* 1. Sistemas a medida: panel de administración                       */
/* ------------------------------------------------------------------ */

const BARS = [38, 52, 44, 63, 57, 72, 49, 80, 68, 88, 74, 94]
const ROWS = [
  { name: "Laura G.", what: "Corte + barba", status: "Confirmada", tone: "text-signal bg-signal/10" },
  { name: "Pedido #482", what: "Domicilio", status: "En camino", tone: "text-azure bg-azure/10" },
  { name: "Hab. 204", what: "Check-in 3:00 p. m.", status: "Lista", tone: "text-emerald-300 bg-emerald-400/10" },
]
const NAV = [
  { label: "Inicio", Icon: ChartIcon },
  { label: "Agenda", Icon: CalendarIcon },
  { label: "Ventas", Icon: ReceiptIcon },
  { label: "Inventario", Icon: BoxIcon },
]

function DashboardViz() {
  return (
    <div className="viz @container panel flex h-full w-full overflow-hidden rounded-[22px]">
      <div className="hidden w-[24%] min-w-[150px] max-w-[200px] flex-col gap-1 border-r border-white/[0.07] p-3 @lg:flex">
        <div className="mb-3 flex items-center gap-2 px-1.5 pt-1">
          <NexoMark className="h-5 w-auto" strokeWidth={11} />
          <span className="text-[0.78rem] font-semibold text-snow">Mi negocio</span>
        </div>
        {NAV.map(({ label, Icon }, i) => (
          <span
            key={label}
            className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[0.74rem] ${i === 0 ? "bg-white/[0.07] text-snow" : "text-dim"}`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </span>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3 p-3.5 @md:p-4">
        <div className="flex items-center justify-between">
          <span className="text-[0.82rem] font-semibold text-snow">Resumen de hoy</span>
          <span className="t-mono rounded-full border border-white/10 px-2 py-0.5 text-[0.66rem] text-haze">En vivo</span>
        </div>

        <div className="grid grid-cols-2 gap-2 @xs:grid-cols-3">
          {[
            ["Ventas", "$2.480.000", "+12%"],
            ["Citas", "18", "+3"],
            ["Pedidos", "32", "+8"],
          ].map(([k, v, d], i) => (
            <div key={k} className={`row-in rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 ${i === 2 ? "hidden @xs:block" : ""}`} style={{ "--i": i }}>
              <span className="block text-[0.66rem] text-dim">{k}</span>
              <span className="t-mono mt-1 block truncate text-[0.75rem] font-medium text-snow @3xs:text-[0.82rem] @md:text-[0.95rem]">{v}</span>
              <span className="t-mono mt-0.5 block text-[0.62rem] text-signal">{d}</span>
            </div>
          ))}
        </div>

        <div className="relative min-h-[60px] flex-1 rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5">
          <div className="absolute inset-x-2.5 top-1/3 border-t border-dashed border-white/[0.06]" />
          <div className="absolute inset-x-2.5 top-2/3 border-t border-dashed border-white/[0.06]" />
          <div className="relative flex h-full items-end gap-[5%]">
            {BARS.map((h, i) => (
              <span
                key={i}
                className="bar flex-1 rounded-t-[4px] bg-gradient-to-t from-electric/60 to-azure"
                style={{ height: `${h}%`, "--i": i, opacity: 0.45 + i * 0.045 }}
              />
            ))}
          </div>
        </div>

        <div className="hidden flex-col gap-1.5 @sm:flex">
          {ROWS.map((r, i) => (
            <div key={r.name} className="row-in flex items-center gap-2.5 rounded-lg bg-white/[0.025] px-2.5 py-1.5" style={{ "--i": i + 3 }}>
              <span className="h-5 w-5 shrink-0 rounded-full bg-gradient-to-br from-azure/60 to-iris/60" />
              <span className="min-w-0 flex-1 truncate text-[0.72rem] text-snow">
                {r.name} <span className="text-dim">· {r.what}</span>
              </span>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[0.62rem] font-medium ${r.tone}`}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 2. Páginas web: navegador + celular                                 */
/* ------------------------------------------------------------------ */

function WebViz() {
  return (
    <div className="viz @container relative h-full w-full">
      <div className="panel absolute left-0 top-0 flex h-[88%] w-[86%] flex-col overflow-hidden rounded-[18px]">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="t-mono ml-1 flex-1 truncate rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[0.62rem] text-dim">tunegocio.com</span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-3.5 @md:p-5">
          <div className="row-in flex items-center justify-between" style={{ "--i": 0 }}>
            <span className="h-3 w-14 rounded-full bg-gradient-to-r from-azure to-signal" />
            <span className="hidden gap-2 @md:flex">
              <Bar className="h-1.5 w-8" />
              <Bar className="h-1.5 w-8" />
              <Bar className="h-1.5 w-8" />
            </span>
            <span className="h-4 w-12 rounded-full bg-electric" />
          </div>
          <div className="grid flex-1 grid-cols-5 items-center gap-4">
            <div className="row-in col-span-3 flex flex-col gap-2" style={{ "--i": 1 }}>
              <span className="h-3.5 w-[92%] rounded-full bg-white/80 @md:h-4" />
              <span className="h-3.5 w-[70%] rounded-full bg-white/80 @md:h-4" />
              <Bar className="mt-1 h-1.5 w-[86%]" />
              <Bar className="h-1.5 w-[64%]" />
              <span className="mt-2 flex gap-2">
                <span className="h-5 w-20 rounded-full bg-electric shadow-[0_6px_20px_-6px_rgba(37,99,235,0.9)]" />
                <span className="h-5 w-14 rounded-full border border-white/15" />
              </span>
            </div>
            <div className="row-in col-span-2 aspect-[4/5] rounded-xl bg-[radial-gradient(circle_at_30%_20%,#67e8f9,transparent_55%),linear-gradient(140deg,#2563eb,#7c5cff)] opacity-90" style={{ "--i": 2 }} />
          </div>
          <div className="row-in hidden grid-cols-3 gap-2 @md:grid" style={{ "--i": 3 }}>
            {[0, 1, 2].map((k) => (
              <span key={k} className="flex flex-col gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2">
                <span className="h-4 w-4 rounded-md bg-azure/30" />
                <Bar className="h-1.5 w-[80%]" />
                <Bar className="h-1.5 w-[55%]" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Celular */}
      <div className="row-in absolute bottom-0 right-0 flex aspect-[9/18.5] w-[31%] flex-col overflow-hidden rounded-[22px] border-[5px] border-[#0b1222] bg-graphite shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(148,178,230,0.18)]" style={{ "--i": 4 }}>
        <div className="mx-auto mt-1.5 h-1.5 w-10 rounded-full bg-black/60" />
        <div className="flex flex-1 flex-col gap-2 p-2.5">
          <div className="flex items-center justify-between">
            <span className="h-2 w-8 rounded-full bg-gradient-to-r from-azure to-signal" />
            <span className="flex flex-col gap-[3px]">
              <Bar className="h-[2px] w-3" />
              <Bar className="h-[2px] w-3" />
            </span>
          </div>
          <span className="aspect-[4/3] w-full rounded-lg bg-[radial-gradient(circle_at_30%_20%,#67e8f9,transparent_55%),linear-gradient(140deg,#2563eb,#7c5cff)]" />
          <span className="h-2 w-[90%] rounded-full bg-white/80" />
          <span className="h-2 w-[65%] rounded-full bg-white/80" />
          <Bar className="h-1 w-[80%]" />
          <span className="mt-auto h-4 w-full rounded-full bg-electric" />
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 3. Automatizaciones: un pedido que se procesa solo                  */
/* ------------------------------------------------------------------ */

const FLOW = [
  { Icon: WhatsAppIcon, title: "Llega un pedido", sub: "por WhatsApp" },
  { Icon: DatabaseIcon, title: "Se registra", sub: "en el sistema" },
  { Icon: BoxIcon, title: "Se descuenta", sub: "del inventario" },
  { Icon: SendIcon, title: "El cliente recibe", sub: "su confirmación" },
]

function FlowViz() {
  return (
    <div className="viz @container flex h-full w-full items-center">
      <ol className="flex w-full flex-col items-stretch @xl:flex-row @xl:items-center">
        {FLOW.map(({ Icon, title, sub }, i) => (
          <li key={title} className="flex flex-col items-stretch @xl:flex-1 @xl:flex-row @xl:items-center">
            <div
              className="flow-node glass flex items-center gap-2.5 rounded-xl p-1.5 pr-3 @sm:gap-3 @sm:rounded-2xl @sm:p-3 @xl:flex-1 @xl:flex-col @xl:items-start @xl:p-4"
              style={{ "--delay": `${i * 0.8 - 0.1}s` }}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-signal @sm:h-10 @sm:w-10 @sm:rounded-xl">
                <Icon className="h-4 w-4 @sm:h-5 @sm:w-5" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="text-[0.84rem] font-semibold text-snow @sm:block @sm:text-[0.9rem]">{title}</span>{" "}
                <span className="text-[0.8rem] text-haze @sm:block">{sub}</span>
              </span>
            </div>
            {i < FLOW.length - 1 && (
              <span
                className="flow-link relative ml-[21.5px] block h-3 w-px bg-gradient-to-b from-white/25 to-white/10 @sm:ml-[31.5px] @sm:h-6 @xl:ml-0 @xl:h-px @xl:w-10 @xl:shrink-0 @xl:bg-gradient-to-r"
                style={{ "--delay": `${i * 0.8}s` }}
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 4. Integraciones: tu sistema al centro                              */
/* ------------------------------------------------------------------ */

const SATS = [
  { label: "WhatsApp", Icon: WhatsAppIcon, x: 50, y: 10 },
  { label: "Pagos en línea", Icon: CardIcon, x: 88, y: 38 },
  { label: "Correo", Icon: MailIcon, x: 74, y: 86 },
  { label: "Hojas de cálculo", Icon: TableIcon, x: 26, y: 86 },
  { label: "APIs", Icon: BracesIcon, x: 12, y: 38 },
]

// Mide el contenedor para dibujar las conexiones en píxeles reales
// (sin deformar trazos ni señales).
function useBoxSize(ref) {
  const [size, setSize] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setSize({ w: Math.round(width), h: Math.round(height) })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return size
}

function HubViz() {
  const ref = useRef(null)
  const { w, h } = useBoxSize(ref)
  return (
    <div ref={ref} className="viz @container relative h-full w-full">
      {w > 0 && (
        <svg viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full">
          {SATS.map((s, i) => {
            const x = (s.x / 100) * w
            const y = (s.y / 100) * h
            return (
              <g key={s.label}>
                <line x1={w / 2} y1={h / 2} x2={x} y2={y} stroke="rgba(148,178,230,0.22)" strokeWidth="1" />
                <line
                  className="flow-signal"
                  x1={x}
                  y1={y}
                  x2={w / 2}
                  y2={h / 2}
                  pathLength="100"
                  stroke="#67e8f9"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ "--delay": `${i * 0.64}s` }}
                />
              </g>
            )
          })}
        </svg>
      )}

      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <span className="lum relative flex h-20 w-20 items-center justify-center rounded-[22px] bg-[linear-gradient(180deg,#111c33,#070c18)] shadow-[0_0_60px_-10px_rgba(56,189,248,0.55)] @md:h-24 @md:w-24">
          <NexoMark className="h-11 w-auto @md:h-12" strokeWidth={10} />
        </span>
        <span className="mt-2 text-[0.8rem] font-semibold text-snow">Tu sistema</span>
      </div>

      {SATS.map(({ label, Icon, x, y }, i) => (
        <div key={label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
          <div className="row-in glass flex items-center gap-2 rounded-full p-1.5 @md:pr-3" style={{ "--i": i }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] text-azure">
              <Icon className="h-4 w-4" />
            </span>
            <span className="hidden whitespace-nowrap text-[0.78rem] font-semibold text-haze @md:inline">{label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 5. Diseño UI/UX: del boceto al diseño final                         */
/* ------------------------------------------------------------------ */

const DAYS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá"]
const SLOTS = ["9:00", "10:30", "12:00", "2:00", "3:30", "5:00"]

function AppScreen({ final }) {
  const box = final ? "" : "border border-dashed border-white/25 bg-transparent"
  return (
    <div className={`flex h-full flex-col gap-1.5 rounded-[14px] p-2.5 @sm:gap-3 @sm:rounded-[18px] @sm:p-4 @md:p-5 ${final ? "bg-[linear-gradient(180deg,#121d35,#0a1222)]" : "bg-[#0a1020]"}`}>
      <div className="flex items-center justify-between">
        <span className={`text-[0.72rem] font-semibold @sm:text-[0.85rem] ${final ? "text-snow" : "text-transparent"}`}>
          {final ? "Agenda tu cita" : <span className={`block h-2.5 w-20 rounded @sm:h-3 @sm:w-28 ${box}`} />}
        </span>
        <span className={`h-5 w-5 rounded-full @sm:h-7 @sm:w-7 ${final ? "bg-gradient-to-br from-azure to-iris" : box}`} />
      </div>
      <div className="grid grid-cols-6 gap-1 @sm:gap-1.5">
        {DAYS.map((d, i) => (
          <span
            key={d}
            className={`flex aspect-square items-center justify-center rounded-md text-[0.58rem] font-semibold @sm:rounded-lg @sm:text-[0.7rem] ${
              final ? (i === 2 ? "bg-electric text-white" : "bg-white/[0.06] text-haze") : box
            }`}
          >
            {final ? d : ""}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-3 content-start gap-1 @sm:gap-1.5">
        {SLOTS.map((t, i) => (
          <span
            key={t}
            className={`t-mono flex h-6 items-center justify-center rounded-md text-[0.58rem] @sm:h-8 @sm:rounded-lg @sm:text-[0.7rem] ${
              final ? (i === 4 ? "bg-signal/15 text-signal ring-1 ring-signal/50" : "bg-white/[0.05] text-haze") : box
            }`}
          >
            {final ? t : ""}
          </span>
        ))}
      </div>
      <div className={`flex min-h-0 flex-1 flex-col justify-center gap-2 overflow-hidden rounded-lg p-2 @sm:rounded-xl @sm:p-3 ${final ? "bg-white/[0.04]" : box}`}>
        {final && (
          <>
            <span className="flex items-center justify-between text-[0.62rem] @sm:text-[0.72rem]">
              <span className="text-dim">Servicio</span>
              <span className="font-semibold text-snow">Corte + barba</span>
            </span>
            <span className="hidden items-center justify-between text-[0.72rem] @sm:flex">
              <span className="text-dim">Duración</span>
              <span className="t-mono text-snow">45 min</span>
            </span>
            <span className="hidden items-center justify-between text-[0.72rem] @sm:flex">
              <span className="text-dim">Recordatorio</span>
              <span className="text-signal">Por WhatsApp</span>
            </span>
          </>
        )}
      </div>
      <span
        className={`flex h-7 shrink-0 items-center justify-center rounded-full text-[0.66rem] font-semibold @sm:h-10 @sm:text-[0.8rem] ${
          final ? "bg-electric text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.9)]" : box
        }`}
      >
        {final ? "Confirmar cita" : ""}
      </span>
    </div>
  )
}

function UxViz() {
  return (
    <div className="viz @container flex h-full w-full flex-col">
      <div className="mb-2 flex items-center justify-between text-[0.75rem] font-semibold @sm:mb-3 @sm:text-[0.78rem]">
        <span className="text-dim">Boceto</span>
        <span className="h-px flex-1 mx-3 bg-gradient-to-r from-white/10 via-signal/40 to-white/10" />
        <span className="text-signal">Diseño final</span>
      </div>
      <div className="relative mx-auto aspect-[4/5] h-full max-h-full min-h-0 w-auto max-w-full flex-1">
        <div className="absolute inset-0">
          <AppScreen />
        </div>
        <div className="ux-final absolute inset-0 shadow-[0_30px_80px_-30px_rgba(37,99,235,0.6)]">
          <AppScreen final />
        </div>
        <span className="ux-scan pointer-events-none absolute -inset-y-3 w-[2px] -translate-x-1/2 rounded-full bg-signal shadow-[0_0_18px_4px_rgba(103,232,249,0.6)]" />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 6. Soporte continuo: estado del sistema                             */
/* ------------------------------------------------------------------ */

const LOG = [
  ["Copia de seguridad completada", "hace 2 min"],
  ["Mejora publicada", "hoy"],
  ["Consulta respondida por WhatsApp", "ayer"],
]

function MonitorViz() {
  return (
    <div className="viz @container panel flex h-full w-full flex-col gap-2.5 rounded-[22px] p-3.5 @sm:gap-4 @sm:p-4 @md:p-5">
      <div className="flex items-center justify-between">
        <span className="text-[0.85rem] font-semibold text-snow">Estado del sistema</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[0.72rem] font-semibold text-emerald-300">
          <span className="ping h-1.5 w-1.5 rounded-full bg-emerald-300 text-emerald-300" />
          En línea
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.02]">
        <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 50 H400" stroke="rgba(148,178,230,0.08)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path
            className="beat-line"
            d="M0 52 H48 L58 52 L66 24 L76 80 L84 52 H148 L158 52 L166 28 L176 76 L184 52 H248 L258 52 L266 20 L276 82 L284 52 H348 L358 52 L366 26 L376 78 L384 52 H400"
            fill="none"
            stroke="#67e8f9"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeDasharray="140 60"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="t-mono absolute left-3 top-2.5 text-[0.66rem] text-dim">Disponibilidad</span>
      </div>

      <div className="flex items-end gap-[3px]">
        {Array.from({ length: 30 }).map((_, i) => (
          <span key={i} className={`h-4 flex-1 rounded-[2px] @sm:h-6 ${i === 21 ? "bg-amber-400/70" : "bg-emerald-400/55"}`} />
        ))}
      </div>

      <ul className="flex flex-col gap-1.5">
        {LOG.map(([t, when], i) => (
          <li key={t} className={`row-in items-center gap-2.5 rounded-lg bg-white/[0.025] px-2.5 py-1.5 @sm:py-2 ${i === 2 ? "hidden @sm:flex" : "flex"}`} style={{ "--i": i }}>
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal/15 text-signal">
              <CheckIcon className="h-3 w-3" />
            </span>
            <span className="min-w-0 flex-1 truncate text-[0.76rem] text-snow">{t}</span>
            <span className="t-mono shrink-0 text-[0.66rem] text-dim">{when}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ------------------------------------------------------------------ */

const VISUALS = {
  dashboard: DashboardViz,
  web: WebViz,
  flow: FlowViz,
  hub: HubViz,
  ux: UxViz,
  monitor: MonitorViz,
}

export default function ServiceVisual({ type }) {
  const V = VISUALS[type]
  return V ? <V /> : null
}

// Ícono representativo de cada servicio (índice y navegación)
export const SERVICE_ICONS = {
  dashboard: ChartIcon,
  web: GlobeIcon,
  flow: SendIcon,
  hub: BracesIcon,
  ux: CalendarIcon,
  monitor: CheckIcon,
}

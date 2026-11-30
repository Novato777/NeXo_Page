import { useEffect, useId, useState } from "react"
import { getWhatsAppLink, site } from "../data/site"
import { liveProjects } from "../data/projects"
import ProjectCarousel from "./ProjectCarousel"
import { WhatsAppIcon, ArrowDownIcon } from "./Icons"
import { REDUCED_QUERY } from "../lib/scroll"

// Sectores reales para los que ya hemos construido (y algunos más)
const SECTORS = ["barbería", "hotel", "carnicería", "tienda", "empresa"]

const NEEDS = ["Sistema a medida", "Página web", "Automatización", "Integraciones", "Servicio técnico"]

function Rotor() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia(REDUCED_QUERY).matches) return
    const id = setInterval(() => setI((n) => (n + 1) % SECTORS.length), 2400)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="rotor text-signal-deep" aria-hidden="true">
      {SECTORS.map((s, n) => (
        <span key={s} className={n === i ? "is-on" : n === (i - 1 + SECTORS.length) % SECTORS.length ? "is-off" : ""}>
          {s}.
        </span>
      ))}
    </span>
  )
}

// Número de la "orden": fecha de hoy, para que la ficha se sienta real
const today = new Date()
const orderNo = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`

function QuickQuote() {
  const id = useId()
  const [needs, setNeeds] = useState(["Sistema a medida"])
  const [business, setBusiness] = useState("")

  const toggle = (n) => setNeeds((l) => (l.includes(n) ? l.filter((x) => x !== n) : [...l, n]))

  const message =
    `Hola NeXo, quiero una cotización.` +
    (business.trim() ? `\n*Negocio:* ${business.trim()}` : "") +
    (needs.length ? `\n*Necesito:* ${needs.join(", ")}` : "")

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        window.open(getWhatsAppLink(message), "_blank", "noopener")
      }}
      aria-labelledby={`${id}-t`}
      className="relative mr-1.5 rounded-[4px] border border-ink bg-card shadow-[6px_6px_0_0_var(--color-ink)] sm:mr-0 sm:shadow-[10px_10px_0_0_var(--color-ink)]"
    >
      <div className="flex items-center justify-between border-b border-ink px-5 py-3">
        <p id={`${id}-t`} className="t-mono font-medium">
          Cotización rápida
        </p>
        <p className="t-mono text-mute">N.º {orderNo}</p>
      </div>

      <div className="grid gap-6 p-4 min-[380px]:p-5 sm:p-6">
        <fieldset>
          <legend className="text-[0.95rem] font-medium">
            <span className="t-mono mr-2 text-signal-deep">A</span>¿Qué necesitas?
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {NEEDS.map((n) => (
              <label key={n} className="chip">
                <input type="checkbox" className="sr-only" checked={needs.includes(n)} onChange={() => toggle(n)} />
                {n}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${id}-b`} className="text-[0.95rem] font-medium">
            <span className="t-mono mr-2 text-signal-deep">B</span>¿Cuál es tu negocio?{" "}
            <span className="text-mute">(opcional)</span>
          </label>
          <input
            id={`${id}-b`}
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            maxLength={80}
            autoComplete="organization"
            placeholder="Ej: Barbería El Clásico…"
            className="field mt-3"
          />
        </div>

        <button type="submit" className="btn btn-ink w-full">
          <WhatsAppIcon className="h-5 w-5" />
          Pedir cotización por WhatsApp
        </button>
        <p className="-mt-3 text-center text-[0.85rem] text-mute">Primera asesoría gratis · sin compromiso</p>
      </div>
    </form>
  )
}

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative pt-16">
      <div aria-hidden="true" className="grid-paper pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_30%,transparent)]" />

      <div className="wrap relative grid gap-10 pb-12 pt-8 sm:gap-12 sm:pb-14 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-20">
        <div className="lg:col-span-7 xl:col-span-7">
          <p className="rubric text-mute" data-reveal>
            Estudio de software · {site.location}
          </p>

          <h1 id="hero-title" className="t-display mt-6 text-[clamp(2.7rem,1.2rem+7.4vw,7.4rem)] sm:mt-8" data-reveal style={{ "--d": 1 }}>
            Software hecho a la medida de tu{" "}
            <span className="block">
              <Rotor />
            </span>
            <span className="sr-only">negocio.</span>
          </h1>

          <p className="t-lead mt-6 max-w-[52ch] text-mute sm:mt-8" data-reveal style={{ "--d": 2 }}>
            Diseñamos y programamos <span className="text-ink">sistemas de gestión, páginas web y automatizaciones</span>{" "}
            para negocios reales. Y si tu computador o impresora falla, también lo dejamos funcionando.
          </p>

          <div className="mt-8 flex flex-col gap-2 sm:mt-10 sm:flex-row sm:items-center sm:gap-3" data-reveal style={{ "--d": 3 }}>
            <a href="#portafolio" className="btn btn-line">
              Ver proyectos en producción
              <ArrowDownIcon className="h-4 w-4" />
            </a>
            <a href="#servicio-tecnico" className="link inline-flex min-h-11 items-center justify-center px-2 text-[0.98rem] text-ink-2">
              Necesito servicio técnico
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pl-4 xl:pl-10" data-reveal style={{ "--d": 2 }}>
          <QuickQuote />
        </div>
      </div>

      {/* Prueba: sistemas funcionando hoy */}
      <div className="relative border-y border-line bg-paper">
        <div className="wrap grid lg:grid-cols-12">
          <div className="flex items-center justify-between gap-3 border-line py-4 lg:col-span-2 lg:border-r lg:pr-4 lg:py-0">
            <p className="t-mono flex items-center gap-3 text-mute">
              <span className="text-[1.6rem] font-medium text-ink">{String(liveProjects.length).padStart(2, "0")}</span>
              <span>
                sistemas en
                <br /> producción hoy
              </span>
            </p>
            <span aria-hidden="true" className="t-mono text-mute lg:hidden">
              &larr; Arrastra &rarr;
            </span>
          </div>
          <ProjectCarousel
            projects={liveProjects}
            className="-mx-[clamp(1.15rem,4vw,3rem)] border-t border-line lg:col-span-10 lg:mx-0 lg:border-t-0"
          />
        </div>
      </div>
    </section>
  )
}

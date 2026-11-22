import { useId, useRef, useState } from "react"
import { devices } from "../data/diagnostic"
import {
  getWhatsAppLink,
  pcServiceWhatsAppLink,
  printerServiceWhatsAppLink,
  techHelpWhatsAppLink,
} from "../data/site"
import NexoMark from "./NexoMark"
import { ComputerIcon, PrinterIcon, CheckIcon, WhatsAppIcon, AlertIcon, ArrowUpRightIcon } from "./Icons"

const DEVICE_ICON = { pc: ComputerIcon, printer: PrinterIcon }
const FALLBACK = { pc: pcServiceWhatsAppLink, printer: printerServiceWhatsAppLink }

/* Ilustraciones de línea del equipo */
function DeviceArt({ device }) {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="dx-stroke" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="1" stopColor="#67e8f9" />
        </linearGradient>
      </defs>
      {device === "pc" && (
        <g stroke="url(#dx-stroke)" strokeWidth="2">
          <rect x="44" y="14" width="112" height="70" rx="6" />
          <rect x="52" y="22" width="96" height="54" rx="2" stroke="rgba(148,178,230,0.35)" strokeWidth="1.2" />
          <path d="M30 88 H170 L182 102 H18 Z" />
          <path d="M86 95 H114" stroke="rgba(148,178,230,0.5)" />
          <path d="M60 34 H104 M60 44 H124 M60 54 H96" stroke="rgba(148,178,230,0.3)" strokeWidth="1.4" />
        </g>
      )}
      {device === "printer" && (
        <g stroke="url(#dx-stroke)" strokeWidth="2">
          <path d="M64 42 V14 H136 V42" />
          <rect x="36" y="42" width="128" height="50" rx="8" />
          <path d="M64 78 V108 H136 V78" />
          <path d="M76 90 H124 M76 98 H112" stroke="rgba(148,178,230,0.35)" strokeWidth="1.4" />
          <circle cx="146" cy="56" r="3" fill="#67e8f9" stroke="none" />
          <path d="M48 56 H80" stroke="rgba(148,178,230,0.35)" strokeWidth="1.4" />
        </g>
      )}
      {!device && (
        <g stroke="rgba(148,178,230,0.35)" strokeWidth="1.6" strokeDasharray="4 5">
          <rect x="54" y="18" width="92" height="84" rx="12" />
          <path d="M88 52 a12 12 0 1 1 18 10 c-4 2-6 5-6 9" />
          <circle cx="100" cy="82" r="1.5" fill="rgba(148,178,230,0.6)" />
        </g>
      )}
    </svg>
  )
}

export default function TechDiagnostic() {
  const uid = useId()
  const [device, setDevice] = useState(null)
  const [type, setType] = useState("")
  const [symptoms, setSymptoms] = useState([])
  const [model, setModel] = useState("")
  const [detail, setDetail] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(null) // { url, blocked }
  const deviceGroupRef = useRef(null)

  const d = device ? devices[device] : null
  const chosen = d ? d.symptoms.filter((s) => symptoms.includes(s.id)) : []
  const solutions = [...new Set(chosen.map((s) => s.solution))]
  const step = !device ? 1 : chosen.length === 0 ? 2 : 3
  const ready = Boolean(device)

  const chooseDevice = (key) => {
    if (key === device) return
    setDevice(key)
    setType("")
    setSymptoms([])
    setError("")
    setSent(null)
  }

  const toggleSymptom = (id) => {
    setSymptoms((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
    setSent(null)
  }

  const buildLink = () => {
    const parts = []
    if (chosen.length) parts.push(`*Síntomas:* ${chosen.map((s) => s.label).join(", ")}`)
    if (model.trim()) parts.push(`*Equipo / modelo:* ${model.trim()}`)
    if (detail.trim()) parts.push(`*Detalle:* ${detail.trim()}`)
    if (!parts.length && !type) return FALLBACK[device]
    const kind = type ? ` (${type.toLowerCase()})` : ""
    return getWhatsAppLink(
      `Hola NeXo 👋, necesito servicio técnico para mi ${d.noun}${kind}.\n\n${parts.join("\n")}${parts.length ? "\n\n" : ""}Quisiera solicitar un diagnóstico.`
    )
  }

  const submit = (e) => {
    e.preventDefault()
    if (!device) {
      setError("Elige si es un computador o una impresora para continuar.")
      deviceGroupRef.current?.querySelector("input")?.focus()
      return
    }
    const url = buildLink()
    const win = window.open(url, "_blank", "noopener")
    setSent({ url, blocked: !win })
  }

  const steps = ["Equipo", "Síntomas", "Detalles"]

  return (
    <section
      id="servicio-tecnico"
      aria-labelledby="tecnico-title"
      className="relative overflow-hidden bg-deep pb-28 pt-16 sm:pb-36 sm:pt-28 lg:pb-48 lg:pt-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="dot-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000,transparent)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night to-transparent" />
        <div className="absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-electric/10 blur-[120px]" />
      </div>

      <div className="wrap relative">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="head-center lg:col-span-7">
            <p className="t-kicker text-azure">Soporte y equipos</p>
            <h2 id="tecnico-title" className="t-h2 mt-5 max-w-[17ch] text-snow">
              Servicio técnico para tus herramientas de trabajo
            </h2>
          </div>
          <div className="head-center lg:col-span-5">
            <p className="t-lead max-w-[54ch] text-haze">
              Diagnóstico transparente, mantenimiento y puesta a punto de computadores e impresoras para que la
              tecnología de tu negocio u hogar nunca se detenga.
            </p>
          </div>
        </div>

        {/* Herramienta */}
        <form onSubmit={submit} noValidate data-fab-avoid className="lum panel mt-10 overflow-hidden rounded-[24px] sm:mt-12 sm:rounded-[28px] lg:mt-16">
          {/* Barra de la herramienta: marca y estado arriba; pasos en su propia fila hasta escritorio */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.015] px-4 py-3.5 min-[360px]:px-5 sm:px-7">
            <span className="flex items-center gap-2.5">
              <NexoMark className="h-4 w-auto" strokeWidth={12} />
              <span className="t-mono text-[0.8rem] text-haze">Diagnóstico NeXo</span>
            </span>
            <ol aria-label="Progreso del diagnóstico" className="order-3 flex w-full items-center gap-1.5 sm:gap-2 lg:order-none lg:w-auto">
              {steps.map((label, i) => {
                const n = i + 1
                const done = n < step || (n === 3 && step === 3 && (model || detail || type))
                const current = n === step
                return (
                  <li key={label} className={`flex min-w-0 items-center gap-1.5 sm:gap-2 ${i < steps.length - 1 ? "flex-1 lg:flex-none" : ""}`}>
                    <span
                      className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[0.75rem] font-semibold transition-colors ${
                        done ? "bg-signal text-ink" : current ? "border border-signal text-signal" : "border border-white/15 text-dim"
                      }`}
                    >
                      {done ? <CheckIcon className="h-3 w-3" /> : n}
                    </span>
                    <span className={`text-[0.8rem] sm:text-[0.82rem] ${current || done ? "text-snow" : "text-dim"}`}>
                      {label}
                      {current && <span className="sr-only"> (paso actual)</span>}
                    </span>
                    {i < steps.length - 1 && <span aria-hidden="true" className="mx-0.5 h-px min-w-2 flex-1 bg-white/15 sm:mx-1 lg:w-8 lg:flex-none" />}
                  </li>
                )
              })}
            </ol>
            <span className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-[0.8rem]" aria-live="polite">
              <span className={`h-2 w-2 rounded-full ${ready ? "status-dot bg-emerald-400 text-emerald-400/60" : "bg-amber-400"}`} />
              <span className={ready ? "text-emerald-300" : "text-haze"}>{ready ? "Listo para enviar" : "Esperando datos"}</span>
            </span>
          </div>

          {/* Celular: pasos → lectura → enviar. Escritorio: pasos y enviar a la
              izquierda, lectura a la derecha ocupando las dos filas. */}
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
            {/* Formulario */}
            <div className="flex flex-col gap-8 p-4 min-[360px]:p-5 sm:gap-9 sm:p-8 lg:col-span-7 lg:row-start-1 lg:p-10 lg:pb-8">
              {/* Paso 1 */}
              <fieldset ref={deviceGroupRef} aria-describedby={error ? `${uid}-err` : undefined}>
                <legend className="text-[1.05rem] font-semibold text-snow">
                  <span className="t-mono mr-2 text-signal">1</span>
                  ¿Qué equipo necesitas revisar?
                </legend>
                <div className="mt-4 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                  {Object.entries(devices).map(([key, v]) => {
                    const Icon = DEVICE_ICON[key]
                    const checked = device === key
                    return (
                      <label
                        key={key}
                        className={`group relative flex cursor-pointer items-center gap-4 rounded-2xl border p-4 pr-11 transition-[border-color,background-color,box-shadow] duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal min-[360px]:flex-col min-[360px]:items-start min-[360px]:gap-3 min-[360px]:pr-4 sm:p-5 ${
                          checked
                            ? "border-signal/60 bg-signal/[0.07] shadow-[0_0_40px_-12px_rgba(103,232,249,0.45)]"
                            : "border-white/10 bg-white/[0.02] hover:border-white/25"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`${uid}-device`}
                          value={key}
                          checked={checked}
                          onChange={() => chooseDevice(key)}
                          className="sr-only"
                        />
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${checked ? "bg-signal/15 text-signal" : "bg-white/[0.05] text-azure"}`}>
                          <Icon className="h-6 w-6" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[1rem] font-semibold text-snow sm:text-[1.05rem]">{v.label}</span>
                          <span className="mt-0.5 block text-[0.85rem] text-haze">{v.hint}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`absolute right-3.5 top-3.5 flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                            checked ? "border-signal bg-signal text-ink" : "border-white/20"
                          }`}
                        >
                          {checked && <CheckIcon className="h-3 w-3" />}
                        </span>
                      </label>
                    )
                  })}
                </div>
                {error && (
                  <p id={`${uid}-err`} role="alert" className="mt-3 flex items-center gap-2 text-[0.9rem] text-amber-300">
                    <AlertIcon className="h-4 w-4" />
                    {error}
                  </p>
                )}
              </fieldset>

              {/* Paso 2 */}
              <fieldset disabled={!device}>
                <legend className={`text-[1.05rem] font-semibold ${device ? "text-snow" : "text-dim"}`}>
                  <span className={`t-mono mr-2 ${device ? "text-signal" : "text-dim"}`}>2</span>
                  ¿Qué está pasando?
                  {device && <span className="ml-2 text-[0.85rem] font-normal text-haze">Puedes elegir varias opciones</span>}
                </legend>
                {!device && <p className="mt-3 text-[0.92rem] text-dim">Elige un equipo para ver los problemas más comunes.</p>}
                <div className={`reveal-rows ${device ? "is-open" : ""}`}>
                  <div>
                    <div className="flex flex-wrap gap-2 pt-4">
                      {d?.symptoms.map((s) => {
                        const on = symptoms.includes(s.id)
                        return (
                          <label
                            key={s.id}
                            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-[0.92rem] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal ${
                              on ? "border-signal/70 bg-signal/10 text-snow" : "border-white/12 bg-white/[0.02] text-haze hover:border-white/30 hover:text-snow"
                            }`}
                          >
                            <input type="checkbox" checked={on} onChange={() => toggleSymptom(s.id)} className="sr-only" />
                            <span aria-hidden="true" className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${on ? "border-signal bg-signal text-ink" : "border-white/25"}`}>
                              {on && <CheckIcon className="h-2.5 w-2.5" />}
                            </span>
                            {s.label}
                          </label>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </fieldset>

              {/* Paso 3 */}
              <fieldset disabled={!device}>
                <legend className={`text-[1.05rem] font-semibold ${device ? "text-snow" : "text-dim"}`}>
                  <span className={`t-mono mr-2 ${device ? "text-signal" : "text-dim"}`}>3</span>
                  Cuéntanos un poco más <span className="text-[0.85rem] font-normal text-haze">(opcional)</span>
                </legend>
                <div className={`reveal-rows ${device ? "is-open" : ""}`}>
                  <div>
                    <div className="grid gap-4 pt-4">
                      {d && (
                        <div role="radiogroup" aria-label="Tipo de equipo" className="flex flex-wrap gap-2">
                          {d.types.map((t) => {
                            const on = type === t
                            return (
                              <label
                                key={t}
                                className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[0.92rem] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal ${
                                  on ? "border-signal/70 bg-signal/10 text-snow" : "border-white/12 text-haze hover:border-white/30 hover:text-snow"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`${uid}-type`}
                                  value={t}
                                  checked={on}
                                  onChange={() => setType(t)}
                                  className="sr-only"
                                />
                                {t}
                              </label>
                            )
                          })}
                        </div>
                      )}
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor={`${uid}-model`} className="mb-1.5 block text-[0.88rem] font-medium text-haze">
                            Marca y modelo
                          </label>
                          <input
                            id={`${uid}-model`}
                            name="modelo"
                            type="text"
                            maxLength={80}
                            autoComplete="off"
                            spellCheck={false}
                            value={model}
                            onChange={(e) => setModel(e.target.value)}
                            placeholder={device === "printer" ? "Ej: Epson L3250…" : "Ej: HP 240 G8…"}
                            className="h-12 w-full rounded-xl border border-white/12 bg-void/60 px-4 text-[1rem] text-snow placeholder:text-dim focus-visible:border-signal/70"
                          />
                        </div>
                        <div>
                          <label htmlFor={`${uid}-detail`} className="mb-1.5 block text-[0.88rem] font-medium text-haze">
                            ¿Qué notas?
                          </label>
                          <input
                            id={`${uid}-detail`}
                            name="detalle"
                            type="text"
                            maxLength={160}
                            autoComplete="off"
                            value={detail}
                            onChange={(e) => setDetail(e.target.value)}
                            placeholder="Ej: se apaga a los 10 minutos…"
                            className="h-12 w-full rounded-xl border border-white/12 bg-void/60 px-4 text-[1rem] text-snow placeholder:text-dim focus-visible:border-signal/70"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>

            {/* Lectura del diagnóstico (en celular aparece al elegir el equipo, antes de enviar) */}
            <div
              className={`${device ? "flex" : "hidden lg:flex"} flex-col gap-6 border-t border-white/[0.07] bg-black/20 p-4 min-[360px]:p-5 sm:p-8 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:border-l lg:border-t-0 lg:p-10`}
            >
              <h3 className="t-mono -mb-2 text-[0.8rem] font-medium text-haze">Diagnóstico preliminar</h3>
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060a14]">
                <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-70" />
                <div className="absolute inset-[12%]">
                  <DeviceArt device={device} />
                </div>
                {device && (
                  <span key={`${device}-${chosen.length}-${type}`} aria-hidden="true" className="scan-line pointer-events-none absolute inset-0">
                    <span className="absolute inset-x-0 top-[38%] h-[12%] bg-gradient-to-b from-transparent to-signal/15" />
                    <span className="absolute inset-x-0 top-1/2 h-px bg-signal/70 shadow-[0_0_12px_rgba(103,232,249,0.8)]" />
                  </span>
                )}
                <span className="t-mono absolute left-3 top-2.5 text-[0.75rem] text-dim">
                  {device ? `Escaneando ${d.noun}` : "Sin equipo"}
                </span>
                {chosen.length > 0 && (
                  <span className="t-mono absolute right-3 top-2.5 rounded-full bg-amber-400/15 px-2 py-0.5 text-[0.75rem] text-amber-300">
                    {chosen.length} {chosen.length === 1 ? "síntoma" : "síntomas"}
                  </span>
                )}
              </div>

              <dl className="grid gap-3 text-[0.95rem]">
                {[
                  ["Equipo", d ? `${d.label}${type ? `, ${type.toLowerCase()}` : ""}` : null],
                  ["Síntomas", chosen.length ? chosen.map((s) => s.label).join(", ") : null],
                  ["Modelo", model.trim() || null],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[96px_1fr] gap-3 border-b border-white/[0.06] pb-3 sm:grid-cols-[112px_1fr]">
                    <dt className="t-mono pt-0.5 text-[0.78rem] text-dim">{k}</dt>
                    <dd className={`min-w-0 ${v ? "text-snow" : "text-dim"}`}>{v || "Sin definir"}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[96px_1fr] gap-3 sm:grid-cols-[112px_1fr]">
                  <dt className="t-mono pt-0.5 text-[0.78rem] text-dim">Posible solución</dt>
                  <dd>
                    {solutions.length ? (
                      <ul className="grid gap-1.5">
                        {solutions.map((s) => (
                          <li key={s} className="flex items-start gap-2 text-signal">
                            <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0" />
                            <span className="text-snow">{s}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-dim">Elige los síntomas para orientarte</span>
                    )}
                  </dd>
                </div>
              </dl>

              {d && (
                <div>
                  <p className="text-[0.88rem] font-semibold text-snow">El servicio para {d.noun === "computador" ? "computadores" : "impresoras"} incluye</p>
                  <ul className="mt-3 grid gap-2">
                    {d.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-haze">
                        <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-azure" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-auto flex items-start gap-2 text-[0.85rem] leading-relaxed text-dim">
                <ArrowUpRightIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Un técnico de NeXo confirma el diagnóstico por WhatsApp, sin compromiso.
              </p>
            </div>

            {/* Acciones */}
            <div className="border-t border-white/[0.07] p-4 min-[360px]:p-5 sm:p-8 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:border-t-0 lg:px-10 lg:pb-10 lg:pt-0">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 lg:border-t lg:border-white/[0.07] lg:pt-7">
                <button type="submit" className="btn btn-primary w-full sm:w-auto sm:shrink-0 sm:whitespace-nowrap">
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>
                    Enviar <span className="hidden min-[440px]:inline">diagnóstico </span>por WhatsApp
                  </span>
                </button>
                <a
                  href={techHelpWhatsAppLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-center text-[0.95rem] text-haze underline decoration-white/25 underline-offset-4 transition-colors hover:text-snow hover:decoration-signal sm:text-left"
                >
                  <span>
                    ¿No sabes qué tiene? Habla con un{" "}
                    <span className="whitespace-nowrap">
                      técnico
                      <ArrowUpRightIcon className="ml-1 inline h-3.5 w-3.5 align-[-0.1em]" />
                    </span>
                  </span>
                </a>
              </div>
              <div aria-live="polite" className="text-center text-[0.92rem] sm:text-left">
                {sent && !sent.blocked && (
                  <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-emerald-300 sm:justify-start">
                    <CheckIcon className="h-4 w-4" />
                    Abrimos WhatsApp con tu diagnóstico en una pestaña nueva.
                    <a href={sent.url} target="_blank" rel="noreferrer" className="text-haze underline underline-offset-4 hover:text-snow">
                      ¿No se abrió?
                    </a>
                  </p>
                )}
                {sent?.blocked && (
                  <p className="mt-4 text-amber-300">
                    Tu navegador bloqueó la ventana.{" "}
                    <a href={sent.url} target="_blank" rel="noreferrer" className="font-semibold text-snow underline underline-offset-4">
                      Abrir WhatsApp
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

import { useId, useRef, useState } from "react"
import { devices } from "../data/diagnostic"
import {
  getWhatsAppLink,
  pcServiceWhatsAppLink,
  printerServiceWhatsAppLink,
  techHelpWhatsAppLink,
} from "../data/site"
import { ComputerIcon, PrinterIcon, CheckIcon, WhatsAppIcon, AlertIcon, ArrowUpRightIcon } from "./Icons"

const DEVICE_ICON = { pc: ComputerIcon, printer: PrinterIcon }
const FALLBACK = { pc: pcServiceWhatsAppLink, printer: printerServiceWhatsAppLink }

/* Ilustraciones de línea del equipo */
function DeviceArt({ device }) {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {device === "pc" && (
        <g stroke="#f2f0ea" strokeWidth="2">
          <rect x="44" y="14" width="112" height="70" rx="6" />
          <rect x="52" y="22" width="96" height="54" rx="2" stroke="rgba(242,240,234,0.35)" strokeWidth="1.2" />
          <path d="M30 88 H170 L182 102 H18 Z" />
          <path d="M86 95 H114" stroke="rgba(242,240,234,0.5)" />
          <path d="M60 34 H104 M60 44 H124 M60 54 H96" stroke="rgba(242,240,234,0.3)" strokeWidth="1.4" />
        </g>
      )}
      {device === "printer" && (
        <g stroke="#f2f0ea" strokeWidth="2">
          <path d="M64 42 V14 H136 V42" />
          <rect x="36" y="42" width="128" height="50" rx="8" />
          <path d="M64 78 V108 H136 V78" />
          <path d="M76 90 H124 M76 98 H112" stroke="rgba(242,240,234,0.35)" strokeWidth="1.4" />
          <circle cx="146" cy="56" r="3" fill="#ff4d1f" stroke="none" />
          <path d="M48 56 H80" stroke="rgba(242,240,234,0.35)" strokeWidth="1.4" />
        </g>
      )}
      {!device && (
        <g stroke="rgba(242,240,234,0.35)" strokeWidth="1.6" strokeDasharray="4 5">
          <rect x="54" y="18" width="92" height="84" rx="12" />
          <path d="M88 52 a12 12 0 1 1 18 10 c-4 2-6 5-6 9" />
          <circle cx="100" cy="82" r="1.5" fill="rgba(242,240,234,0.6)" />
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
      className="relative overflow-hidden bg-coal py-20 text-chalk sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="grid-coal pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />

      <div className="wrap relative">
        <p className="rubric text-ash" data-reveal>
          § 03 · Servicio técnico
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="tecnico-title" className="t-h2 max-w-[14ch] lg:col-span-7" data-reveal>
            Tus equipos de trabajo, <span className="text-signal">funcionando.</span>
          </h2>
          <p className="t-lead max-w-[48ch] text-ash lg:col-span-5" data-reveal style={{ "--d": 1 }}>
            Diagnóstico transparente, mantenimiento y puesta a punto de computadores e impresoras. Llena la orden y un
            técnico te responde por WhatsApp.
          </p>
        </div>

        {/* Orden de servicio */}
        <form
          onSubmit={submit}
          noValidate
          data-fab-avoid
          className="-mx-[clamp(1.15rem,4vw,3rem)] mt-10 overflow-hidden border-y border-rule bg-coal-2 sm:mx-0 sm:mt-12 sm:rounded-[6px] sm:border lg:mt-16"
          data-reveal
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-5 py-3.5 sm:px-7">
            <span className="t-mono text-chalk">Orden de servicio</span>
            <ol aria-label="Progreso del diagnóstico" className="order-3 flex w-full items-center gap-2 lg:order-none lg:w-auto">
              {steps.map((label, i) => {
                const n = i + 1
                const done = n < step || (n === 3 && step === 3 && (model || detail || type))
                const current = n === step
                return (
                  <li key={label} className={`flex min-w-0 items-center gap-2 ${i < steps.length - 1 ? "flex-1 lg:flex-none" : ""}`}>
                    <span
                      className={`t-mono flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 transition-colors ${
                        done ? "bg-signal text-ink" : current ? "border border-signal text-signal" : "border border-rule text-ash"
                      }`}
                    >
                      {done ? <CheckIcon className="h-3 w-3" /> : n}
                    </span>
                    <span className={`text-[0.85rem] ${current || done ? "text-chalk" : "text-ash"}`}>
                      {label}
                      {current && <span className="sr-only"> (paso actual)</span>}
                    </span>
                    {i < steps.length - 1 && <span aria-hidden="true" className="h-px min-w-2 flex-1 bg-rule lg:w-8 lg:flex-none" />}
                  </li>
                )
              })}
            </ol>
            <span className="t-mono flex items-center gap-2 text-ash" aria-live="polite">
              <span className={`h-2 w-2 rounded-full ${ready ? "pulse-dot bg-ok-light text-ok-light" : "bg-signal"}`} />
              {ready ? "Listo para enviar" : "Esperando datos"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
            {/* Formulario */}
            <div className="flex flex-col gap-8 p-5 sm:gap-9 sm:p-8 lg:col-span-7 lg:row-start-1 lg:p-10 lg:pb-8">
              {/* Paso 1 */}
              <fieldset ref={deviceGroupRef} aria-describedby={error ? `${uid}-err` : undefined}>
                <legend className="text-[1.05rem] font-medium">
                  <span className="t-mono mr-2 text-signal">01</span>
                  ¿Qué equipo necesitas revisar?
                </legend>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {Object.entries(devices).map(([key, v]) => {
                    const Icon = DEVICE_ICON[key]
                    const checked = device === key
                    return (
                      <label
                        key={key}
                        className={`relative flex cursor-pointer items-center gap-4 rounded-[6px] border p-4 pr-12 sm:flex-col sm:items-start sm:gap-3 sm:pr-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal sm:p-5 ${
                          checked ? "border-signal bg-signal text-ink" : "border-rule hover:border-ash"
                        }`}
                      >
                        <input type="radio" name={`${uid}-device`} value={key} checked={checked} onChange={() => chooseDevice(key)} className="sr-only" />
                        <Icon className="h-7 w-7 shrink-0" />
                        <span>
                          <span className="block text-[1.05rem] font-semibold">{v.label}</span>
                          <span className={`mt-0.5 block text-[0.86rem] ${checked ? "text-ink/75" : "text-ash"}`}>{v.hint}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`absolute right-3.5 top-3.5 flex h-5 w-5 items-center justify-center rounded-full border ${checked ? "border-ink bg-ink text-signal" : "border-rule"}`}
                        >
                          {checked && <CheckIcon className="h-3 w-3" />}
                        </span>
                      </label>
                    )
                  })}
                </div>
                {error && (
                  <p id={`${uid}-err`} role="alert" className="mt-3 flex items-center gap-2 text-[0.92rem] text-signal">
                    <AlertIcon className="h-4 w-4" />
                    {error}
                  </p>
                )}
              </fieldset>

              {/* Paso 2 */}
              <fieldset disabled={!device}>
                <legend className={`text-[1.05rem] font-medium ${device ? "" : "text-ash"}`}>
                  <span className={`t-mono mr-2 ${device ? "text-signal" : "text-ash"}`}>02</span>
                  ¿Qué está pasando?
                  {device && <span className="ml-2 text-[0.85rem] font-normal text-ash">Puedes elegir varias</span>}
                </legend>
                {!device && <p className="mt-3 text-[0.92rem] text-ash">Elige un equipo para ver los problemas más comunes.</p>}
                <div className={`reveal-rows ${device ? "is-open" : ""}`}>
                  <div>
                    <div className="flex flex-wrap gap-2 pt-4">
                      {d?.symptoms.map((s) => (
                        <label key={s.id} className="chip chip-dark">
                          <input type="checkbox" checked={symptoms.includes(s.id)} onChange={() => toggleSymptom(s.id)} className="sr-only" />
                          {s.label}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </fieldset>

              {/* Paso 3 */}
              <fieldset disabled={!device}>
                <legend className={`text-[1.05rem] font-medium ${device ? "" : "text-ash"}`}>
                  <span className={`t-mono mr-2 ${device ? "text-signal" : "text-ash"}`}>03</span>
                  Cuéntanos un poco más <span className="text-[0.85rem] font-normal text-ash">(opcional)</span>
                </legend>
                <div className={`reveal-rows ${device ? "is-open" : ""}`}>
                  <div>
                    <div className="grid gap-4 pt-4">
                      {d && (
                        <div role="radiogroup" aria-label="Tipo de equipo" className="flex flex-wrap gap-2">
                          {d.types.map((t) => (
                            <label key={t} className="chip chip-dark">
                              <input type="radio" name={`${uid}-type`} value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
                              {t}
                            </label>
                          ))}
                        </div>
                      )}
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor={`${uid}-model`} className="mb-1.5 block text-[0.88rem] text-ash">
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
                            className="field field-dark"
                          />
                        </div>
                        <div>
                          <label htmlFor={`${uid}-detail`} className="mb-1.5 block text-[0.88rem] text-ash">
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
                            className="field field-dark"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>

            {/* Lectura del diagnóstico */}
            <div
              className={`${device ? "flex" : "hidden lg:flex"} flex-col gap-6 border-t border-rule bg-coal p-5 sm:p-8 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:border-l lg:border-t-0 lg:p-10`}
            >
              <h3 className="t-mono -mb-2 text-ash">Diagnóstico preliminar</h3>
              <div className="grid-coal relative aspect-[16/9] overflow-hidden rounded-[4px] border border-rule">
                <div className="absolute inset-[12%]">
                  <DeviceArt device={device} />
                </div>
                {device && (
                  <span key={`${device}-${chosen.length}-${type}`} aria-hidden="true" className="scan-line pointer-events-none absolute inset-0">
                    <span className="absolute inset-x-0 top-1/2 h-px bg-signal shadow-[0_0_12px_rgba(255,77,31,0.8)]" />
                  </span>
                )}
                <span className="t-mono absolute left-3 top-2.5 text-ash">{device ? `Revisando ${d.noun}` : "Sin equipo"}</span>
                {chosen.length > 0 && (
                  <span className="t-mono absolute right-3 top-2.5 rounded-full bg-signal px-2 py-0.5 text-ink">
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
                  <div key={k} className="grid grid-cols-[96px_1fr] gap-3 border-b border-rule pb-3 sm:grid-cols-[120px_1fr]">
                    <dt className="t-mono pt-0.5 text-ash">{k}</dt>
                    <dd className={`min-w-0 ${v ? "text-chalk" : "text-ash"}`}>{v || "Sin definir"}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[96px_1fr] gap-3 sm:grid-cols-[120px_1fr]">
                  <dt className="t-mono pt-0.5 text-ash">Posible solución</dt>
                  <dd>
                    {solutions.length ? (
                      <ul className="grid gap-1.5">
                        {solutions.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-signal" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-ash">Elige los síntomas para orientarte</span>
                    )}
                  </dd>
                </div>
              </dl>

              {d && (
                <div>
                  <p className="text-[0.9rem] font-medium">El servicio para {d.noun === "computador" ? "computadores" : "impresoras"} incluye</p>
                  <ul className="mt-3 grid gap-2">
                    {d.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-ash">
                        <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 bg-signal" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-auto flex items-start gap-2 text-[0.86rem] leading-relaxed text-ash">
                <ArrowUpRightIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Un técnico de NeXo confirma el diagnóstico por WhatsApp, sin compromiso.
              </p>
            </div>

            {/* Acciones */}
            <div className="border-t border-rule p-5 sm:p-8 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:border-t-0 lg:px-10 lg:pb-10 lg:pt-0">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 lg:border-t lg:border-rule lg:pt-7">
                <button type="submit" className="btn btn-signal w-full sm:w-auto">
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>
                    Enviar <span className="hidden min-[440px]:inline">diagnóstico </span>por WhatsApp
                  </span>
                </button>
                <a
                  href={techHelpWhatsAppLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-center text-[0.95rem] text-ash underline decoration-rule underline-offset-4 transition-colors hover:text-chalk hover:decoration-signal"
                >
                  ¿No sabes qué tiene? Habla con un técnico
                </a>
              </div>
              <div aria-live="polite" className="text-center text-[0.92rem] sm:text-left">
                {sent && !sent.blocked && (
                  <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-ok-light sm:justify-start">
                    <CheckIcon className="h-4 w-4" />
                    Abrimos WhatsApp con tu diagnóstico en una pestaña nueva.
                    <a href={sent.url} target="_blank" rel="noreferrer" className="text-ash underline underline-offset-4 hover:text-chalk">
                      ¿No se abrió?
                    </a>
                  </p>
                )}
                {sent?.blocked && (
                  <p className="mt-4 text-signal">
                    Tu navegador bloqueó la ventana.{" "}
                    <a href={sent.url} target="_blank" rel="noreferrer" className="font-semibold text-chalk underline underline-offset-4">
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

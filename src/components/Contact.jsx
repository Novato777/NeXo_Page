import { useEffect, useId, useRef, useState } from "react"
import { site, whatsappLink, getWhatsAppLink, serviceOptions } from "../data/site"
import { SERVICE_EVENT } from "../lib/scroll"
import EmailText from "./EmailText"
import { OpenStatus } from "./Navbar"
import { WhatsAppIcon, MailIcon, MapPinIcon, ClockIcon, ArrowUpRightIcon, CheckIcon, AlertIcon } from "./Icons"

const methods = [
  { icon: WhatsAppIcon, label: "WhatsApp", value: site.whatsappDisplay, href: whatsappLink, external: true },
  { icon: MailIcon, label: "Correo", value: <EmailText />, href: `mailto:${site.email}` },
  { icon: MapPinIcon, label: "Ubicación", value: site.location, href: site.mapsUrl, external: true },
  { icon: ClockIcon, label: "Horario", value: site.hours, href: null },
]

const promises = ["La primera asesoría es gratis", "Respuesta por WhatsApp", "Sin compromiso"]

export default function Contact() {
  const id = useId()
  const nameRef = useRef(null)
  const [form, setForm] = useState({ nombre: "", negocio: "", servicio: serviceOptions[0], mensaje: "" })
  const [error, setError] = useState("")
  const [status, setStatus] = useState("idle") // idle | opening | sent | blocked
  const [sentUrl, setSentUrl] = useState("")
  const [flash, setFlash] = useState(false)

  // Un "Cotizar" de la lista de servicios preselecciona la opción
  useEffect(() => {
    const onPick = (e) => {
      if (!serviceOptions.includes(e.detail)) return
      setForm((f) => ({ ...f, servicio: e.detail }))
      setFlash(true)
      setTimeout(() => setFlash(false), 1600)
    }
    window.addEventListener(SERVICE_EVENT, onPick)
    return () => window.removeEventListener(SERVICE_EVENT, onPick)
  }, [])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (name === "nombre" && error && value.trim().length >= 2) setError("")
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (form.nombre.trim().length < 2) {
      setError("Escribe tu nombre para saber cómo llamarte.")
      nameRef.current?.focus()
      return
    }
    const msg =
      `Hola NeXo, soy *${form.nombre.trim()}*` +
      (form.negocio.trim() ? ` de *${form.negocio.trim()}*` : "") +
      `.\nMe interesa: *${form.servicio}*.` +
      (form.mensaje.trim() ? `\n\n${form.mensaje.trim()}` : "")
    const url = getWhatsAppLink(msg)
    // Se abre dentro del evento del usuario para que el navegador no la bloquee.
    const win = window.open(url, "_blank", "noopener")
    setSentUrl(url)
    if (!win) {
      setStatus("blocked")
      return
    }
    setStatus("opening")
    setTimeout(() => setStatus("sent"), 900)
  }

  const label = "mb-2 block text-[0.92rem] font-medium"

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden bg-coal py-20 text-chalk sm:py-28 lg:py-36">
      <div aria-hidden="true" className="grid-coal pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_top,#000,transparent_75%)]" />

      <div className="wrap relative">
        <p className="rubric text-ash" data-reveal>
          § 06 · Contacto
        </p>

        <div className="mt-8 grid grid-cols-1 gap-12 sm:mt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 id="contacto-title" className="t-display text-[clamp(3.2rem,1.6rem+6vw,7rem)]" data-reveal>
              Hablemos<span className="text-signal">.</span>
            </h2>
            <p className="t-lead mt-8 max-w-[40ch] text-ash" data-reveal style={{ "--d": 1 }}>
              Cuéntanos qué quieres lograr y te respondemos por WhatsApp con una propuesta clara.
            </p>

            <ul className="mt-8 grid gap-2.5" data-reveal style={{ "--d": 2 }}>
              {promises.map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <CheckIcon className="h-4 w-4 text-signal" />
                  {t}
                </li>
              ))}
            </ul>

            <ul className="mt-12 border-t border-rule" data-reveal style={{ "--d": 3 }}>
              {methods.map((m) => {
                const Icon = m.icon
                const inner = (
                  <>
                    <Icon className="h-5 w-5 shrink-0 text-ash" />
                    <span className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-4">
                      <span className="t-mono block text-ash sm:w-24 sm:shrink-0">{m.label}</span>
                      <span className="mt-0.5 block [overflow-wrap:anywhere] sm:mt-0">{m.value}</span>
                    </span>
                    {m.href && <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-ash transition-colors group-hover:text-signal" />}
                  </>
                )
                return (
                  <li key={m.label} className="border-b border-rule">
                    {m.href ? (
                      <a
                        href={m.href}
                        target={m.external ? "_blank" : undefined}
                        rel={m.external ? "noreferrer" : undefined}
                        className="group flex items-center gap-4 py-4 transition-colors hover:text-signal"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 py-4">{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
            <OpenStatus dark className="t-mono mt-6 text-ash" />
          </div>

          <div className="lg:col-span-7 lg:col-start-6 lg:pl-6" data-reveal style={{ "--d": 1 }}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="mr-1.5 rounded-[6px] bg-paper p-4 text-ink shadow-[6px_6px_0_0_var(--color-signal)] min-[380px]:p-6 sm:mr-0 sm:p-10 sm:shadow-[12px_12px_0_0_var(--color-signal)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-ink pb-4">
                <h3 className="t-h3 text-[1.4rem] sm:text-[1.6rem]">Cuéntanos de tu proyecto</h3>
                <span className="t-mono hidden text-mute sm:block">Formulario · 1 min</span>
              </div>
              <p className="mt-4 text-[0.98rem] text-mute">Llena esto y te abrimos WhatsApp con tu mensaje listo.</p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${id}-nombre`} className={label}>
                    Tu nombre <span className="font-normal text-mute">(obligatorio)</span>
                  </label>
                  <input
                    ref={nameRef}
                    id={`${id}-nombre`}
                    name="nombre"
                    autoComplete="name"
                    value={form.nombre}
                    onChange={onChange}
                    aria-invalid={error ? "true" : undefined}
                    aria-describedby={error ? `${id}-nombre-err` : undefined}
                    placeholder="Ej: Laura Gómez…"
                    className={`field ${error ? "!border-signal-deep" : ""}`}
                  />
                  {error && (
                    <p id={`${id}-nombre-err`} className="mt-2 flex items-center gap-1.5 text-[0.88rem] text-signal-deep">
                      <AlertIcon className="h-4 w-4" />
                      {error}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor={`${id}-negocio`} className={label}>
                    Tu negocio <span className="font-normal text-mute">(opcional)</span>
                  </label>
                  <input
                    id={`${id}-negocio`}
                    name="negocio"
                    autoComplete="organization"
                    value={form.negocio}
                    onChange={onChange}
                    placeholder="Ej: Panadería La Espiga…"
                    className="field"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor={`${id}-servicio`} className={label}>
                  ¿Qué necesitas?
                </label>
                <div className="relative">
                  <select
                    id={`${id}-servicio`}
                    name="servicio"
                    value={form.servicio}
                    onChange={onChange}
                    className={`field appearance-none pr-12 transition-[box-shadow,border-color] ${flash ? "!border-ink shadow-[0_0_0_3px_rgba(255,77,31,0.45)]" : ""}`}
                  >
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-mute" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor={`${id}-mensaje`} className={label}>
                  Detalles <span className="font-normal text-mute">(opcional)</span>
                </label>
                <textarea
                  id={`${id}-mensaje`}
                  name="mensaje"
                  rows={4}
                  maxLength={600}
                  value={form.mensaje}
                  onChange={onChange}
                  placeholder="Ej: Quiero que mis clientes puedan agendar citas en línea…"
                  className="field resize-none"
                />
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button type="submit" className="btn btn-ink w-full sm:w-auto sm:px-8" aria-describedby={`${id}-status`}>
                  {status === "opening" ? (
                    <>
                      <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-paper/30 border-t-paper" />
                      Abriendo WhatsApp…
                    </>
                  ) : (
                    <>
                      <WhatsAppIcon className="h-5 w-5" />
                      Enviar por WhatsApp
                    </>
                  )}
                </button>
                <p className="text-center text-[0.86rem] text-mute sm:text-left">No guardamos tus datos: el mensaje sale desde tu WhatsApp.</p>
              </div>

              <div id={`${id}-status`} aria-live="polite" className="text-[0.95rem]">
                {status === "sent" && (
                  <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-[6px] border border-ok/30 bg-ok/10 px-4 py-3 text-ok">
                    <CheckIcon className="h-4 w-4" />
                    Listo. Abrimos WhatsApp con tu mensaje en una pestaña nueva.
                    <a href={sentUrl} target="_blank" rel="noreferrer" className="font-medium text-ink underline underline-offset-4">
                      ¿No se abrió?
                    </a>
                  </p>
                )}
                {status === "blocked" && (
                  <p className="mt-5 rounded-[6px] border border-signal-deep/30 bg-signal/10 px-4 py-3 text-signal-deep">
                    Tu navegador bloqueó la ventana nueva.{" "}
                    <a href={sentUrl} target="_blank" rel="noreferrer" className="font-medium text-ink underline underline-offset-4">
                      Abrir WhatsApp
                    </a>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

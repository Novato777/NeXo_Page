import { useId, useRef, useState } from "react"
import { site, whatsappLink, getWhatsAppLink, serviceOptions } from "../data/site"
import NexoMark from "./NexoMark"
import EmailText from "./EmailText"
import { WhatsAppIcon, MailIcon, MapPinIcon, ClockIcon, ArrowUpRightIcon, CheckIcon, AlertIcon } from "./Icons"

const methods = [
  { icon: WhatsAppIcon, label: "WhatsApp", value: site.whatsappDisplay, href: whatsappLink, external: true },
  { icon: MailIcon, label: "Correo", value: <EmailText />, href: `mailto:${site.email}` },
  { icon: MapPinIcon, label: "Ubicación", value: site.location, href: site.mapsUrl, external: true },
  { icon: ClockIcon, label: "Horario", value: site.hours, href: null },
]

const promises = ["La primera asesoría es gratis", "Respuesta por WhatsApp en minutos", "Sin compromiso"]

const field =
  "w-full rounded-2xl border border-white/12 bg-[#0a1020] px-4 py-3.5 text-[1rem] text-snow placeholder:text-dim transition-colors hover:border-white/25 focus-visible:border-signal/70"

export default function Contact() {
  const id = useId()
  const nameRef = useRef(null)
  const [form, setForm] = useState({ nombre: "", negocio: "", servicio: serviceOptions[0], mensaje: "" })
  const [error, setError] = useState("")
  const [status, setStatus] = useState("idle") // idle | opening | sent | blocked
  const [sentUrl, setSentUrl] = useState("")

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

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="sheet grain relative overflow-hidden bg-void pb-20 pt-20 sm:pb-24 sm:pt-28 lg:pb-32 lg:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-[15%] bottom-[-20%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.28),transparent)] blur-2xl" />
        <div className="absolute -right-[10%] -top-[10%] h-[60%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(124,92,255,0.16),transparent)] blur-2xl" />
        <NexoMark className="absolute -right-[6%] top-[8%] hidden h-[110%] w-auto opacity-[0.05] lg:block" strokeWidth={2.5} />
      </div>

      <div className="wrap relative grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-10">
        <div className="head-center lg:col-span-5 lg:row-start-1">
          <p className="t-kicker text-azure">Hablemos</p>
          <h2 id="contacto-title" className="t-display mt-5 max-w-[9ch] text-[clamp(2.8rem,1.4rem+4.4vw,5.4rem)] text-snow">
            ¿Listo para crecer?
          </h2>
          <p className="t-lead mt-6 max-w-[42ch] text-haze">
            Cuéntanos tu proyecto y te respondemos por WhatsApp en minutos.{" "}
            <span className="font-semibold text-snow">La primera asesoría es gratis.</span>
          </p>

          <ul className="mt-8 grid w-fit gap-2.5 text-left lg:w-auto">
            {promises.map((t) => (
              <li key={t} className="flex items-center gap-3 text-[1rem] text-snow">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-signal/15 text-signal">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <form
            onSubmit={onSubmit}
            noValidate
            className="lum glass relative rounded-[24px] p-4 shadow-[0_40px_120px_-40px_rgba(37,99,235,0.45)] min-[360px]:p-6 sm:rounded-[30px] sm:p-10"
          >
            <h3 className="text-[1.5rem] font-bold tracking-[-0.02em] text-snow [font-stretch:108%]">Cuéntanos de tu proyecto</h3>
            <p className="mt-1.5 text-[0.98rem] text-haze">Llena esto y te abrimos WhatsApp con tu mensaje listo.</p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-nombre`} className="mb-2 block text-[0.92rem] font-semibold text-snow">
                  Tu nombre <span className="font-normal text-dim">(obligatorio)</span>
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
                  className={`${field} ${error ? "border-amber-400/70" : ""}`}
                />
                {error && (
                  <p id={`${id}-nombre-err`} className="mt-2 flex items-center gap-1.5 text-[0.88rem] text-amber-300">
                    <AlertIcon className="h-4 w-4" />
                    {error}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor={`${id}-negocio`} className="mb-2 block text-[0.92rem] font-semibold text-snow">
                  Tu negocio <span className="font-normal text-dim">(opcional)</span>
                </label>
                <input
                  id={`${id}-negocio`}
                  name="negocio"
                  autoComplete="organization"
                  value={form.negocio}
                  onChange={onChange}
                  placeholder="Ej: Panadería La Espiga…"
                  className={field}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor={`${id}-servicio`} className="mb-2 block text-[0.92rem] font-semibold text-snow">
                ¿Qué necesitas?
              </label>
              <div className="relative">
                <select id={`${id}-servicio`} name="servicio" value={form.servicio} onChange={onChange} className={`${field} appearance-none pr-12`}>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s} className="bg-[#0a1020] text-snow">
                      {s}
                    </option>
                  ))}
                </select>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-haze" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor={`${id}-mensaje`} className="mb-2 block text-[0.92rem] font-semibold text-snow">
                Detalles <span className="font-normal text-dim">(opcional)</span>
              </label>
              <textarea
                id={`${id}-mensaje`}
                name="mensaje"
                rows={4}
                maxLength={600}
                value={form.mensaje}
                onChange={onChange}
                placeholder="Ej: Quiero que mis clientes puedan agendar citas en línea…"
                className={`${field} resize-none`}
              />
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button type="submit" className="btn btn-primary w-full sm:w-auto sm:shrink-0 sm:whitespace-nowrap sm:px-9" aria-describedby={`${id}-status`}>
                {status === "opening" ? (
                  <>
                    <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Abriendo WhatsApp…
                  </>
                ) : (
                  <>
                    <WhatsAppIcon className="h-5 w-5" />
                    Enviar por WhatsApp
                  </>
                )}
              </button>
              <p className="text-center text-[0.88rem] text-dim sm:text-left">No guardamos tus datos: el mensaje sale desde tu WhatsApp.</p>
            </div>

            <div id={`${id}-status`} aria-live="polite" className="text-[0.95rem]">
              {status === "sent" && (
                <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-3 text-emerald-200">
                  <CheckIcon className="h-4 w-4" />
                  Listo. Abrimos WhatsApp con tu mensaje en una pestaña nueva.
                  <a href={sentUrl} target="_blank" rel="noreferrer" className="font-semibold text-snow underline underline-offset-4">
                    ¿No se abrió?
                  </a>
                </p>
              )}
              {status === "blocked" && (
                <p className="mt-5 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3 text-amber-200">
                  Tu navegador bloqueó la ventana nueva.{" "}
                  <a href={sentUrl} target="_blank" rel="noreferrer" className="font-semibold text-snow underline underline-offset-4">
                    Abrir WhatsApp
                  </a>
                </p>
              )}
            </div>
          </form>
        </div>

        <ul className="grid grid-cols-1 gap-px self-start overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:grid-cols-1">
          {methods.map((m) => {
            const Icon = m.icon
            const inner = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-azure">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.8rem] font-medium text-dim">{m.label}</span>
                  <span className="block text-[1rem] font-semibold text-snow [overflow-wrap:anywhere]">{m.value}</span>
                </span>
                {m.href && <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-dim transition-colors group-hover:text-signal" />}
              </>
            )
            return (
              <li key={m.label} className="flex bg-void">
                {m.href ? (
                  <a
                    href={m.href}
                    target={m.external ? "_blank" : undefined}
                    rel={m.external ? "noreferrer" : undefined}
                    className="group flex w-full items-center gap-4 px-4 py-3.5 transition-colors hover:bg-white/[0.03]"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex w-full items-center gap-4 px-4 py-3.5">{inner}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

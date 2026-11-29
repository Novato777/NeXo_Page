import { services } from "../data/services"
import { pickService } from "../lib/scroll"
import { ArrowUpRightIcon, ArrowRightIcon } from "./Icons"

const pad = (n) => String(n).padStart(2, "0")

export default function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="py-16 sm:py-28 lg:py-36">
      <div className="wrap">
        <p className="rubric text-mute" data-reveal>
          § 01 · Servicios
        </p>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="servicios-title" className="t-h2 max-w-[13ch] lg:col-span-7" data-reveal>
            Lo que construimos para tu negocio
          </h2>
          <p className="t-lead max-w-[46ch] text-mute lg:col-span-5" data-reveal style={{ "--d": 1 }}>
            Cada proyecto empieza por entender cómo trabajas. Después lo convertimos en software que tu equipo usa sin
            manual.
          </p>
        </div>

        <ol className="mt-10 border-t border-ink sm:mt-14 lg:mt-20">
          {services.map((s, i) => (
            <li key={s.id} id={s.id} className="group relative border-b border-line" data-reveal>
              {/* Fondo que entra al pasar el cursor (escritorio) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:group-hover:scale-y-100"
              />
              <div className="relative grid gap-3 py-7 transition-colors duration-300 sm:py-9 lg:grid-cols-12 lg:items-start lg:gap-8 lg:px-6 lg:group-hover:text-chalk">
                <span className="t-mono hidden pt-2 text-mute transition-colors lg:col-span-1 lg:block lg:group-hover:text-signal">{pad(i + 1)}</span>

                <div className="lg:col-span-4">
                  <p className="t-mono text-mute transition-colors lg:group-hover:text-ash">
                    <span className="mr-2 text-signal-deep lg:hidden">{pad(i + 1)}</span>
                    {s.kicker}
                  </p>
                  <h3 className="t-h3 mt-2 text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)]">{s.title}</h3>
                </div>

                <div className="lg:col-span-5">
                  <p className="max-w-[52ch] text-[1rem] leading-relaxed text-ink-2 transition-colors sm:text-[1.02rem] lg:group-hover:text-chalk">
                    {s.lead} <span className="hidden sm:inline">{s.text}</span>
                  </p>
                  <ul className="mt-4 grid gap-1.5 sm:flex sm:flex-wrap sm:gap-x-5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-[0.92rem] text-mute transition-colors lg:group-hover:text-ash">
                        <span aria-hidden="true" className="h-1 w-1 bg-signal" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1 lg:col-span-2 lg:flex lg:justify-end">
                  <a
                    href="#contacto"
                    onClick={() => pickService(s.option)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-[0.92rem] font-medium transition-colors hover:bg-signal hover:text-ink lg:group-hover:border-rule"
                  >
                    Cotizar
                    <ArrowUpRightIcon className="h-4 w-4" />
                    <span className="sr-only">{s.title}</span>
                  </a>
                </div>
              </div>
            </li>
          ))}

          {/* Servicio técnico: otra línea del negocio, con su propia sección */}
          <li className="relative -mx-[clamp(1.15rem,4vw,3rem)] border-b border-line bg-paper-2 px-[clamp(1.15rem,4vw,3rem)] lg:mx-0 lg:px-0" data-reveal>
            <a href="#servicio-tecnico" className="group grid gap-4 py-7 sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-6">
              <span className="t-mono hidden text-signal-deep lg:col-span-1 lg:block">{pad(services.length + 1)}</span>
              <div className="lg:col-span-4">
                <p className="t-mono text-mute">
                  <span className="mr-2 text-signal-deep lg:hidden">{pad(services.length + 1)}</span>
                  Soporte y equipos
                </p>
                <h3 className="t-h3 mt-2 text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)]">Servicio técnico</h3>
              </div>
              <p className="max-w-[52ch] text-[1.02rem] leading-relaxed text-ink-2 lg:col-span-5">
                Mantenimiento, formateo y reparación de computadores e impresoras. Haz un diagnóstico en línea y te
                respondemos por WhatsApp.
              </p>
              <span className="inline-flex items-center gap-2 font-medium lg:col-span-2 lg:justify-end">
                Diagnosticar
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          </li>
        </ol>
      </div>
    </section>
  )
}

import { projects } from "../data/projects"
import { whatsappLink } from "../data/site"
import { ArrowUpRightIcon, WhatsAppIcon } from "./Icons"

const pad = (n) => String(n).padStart(2, "0")
const real = projects.filter((p) => p.images)
const placeholder = projects.find((p) => !p.images)

function Screens({ p, flip }) {
  return (
    <div className="relative pb-12 sm:pb-14">
      {/* Navegador */}
      <figure className="overflow-hidden rounded-[6px] border border-ink bg-card shadow-[0_30px_60px_-35px_rgba(18,18,17,0.45)]">
        <div className="flex items-center gap-3 border-b border-ink px-3 py-2.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-ink" />
            <span className="h-2.5 w-2.5 rounded-full border border-ink" />
            <span className="h-2.5 w-2.5 rounded-full border border-ink" />
          </span>
          <span className="t-mono min-w-0 flex-1 truncate rounded-full bg-paper-2 px-3 py-1 normal-case text-mute">{p.domain}</span>
        </div>
        <img
          src={p.images.desktop}
          alt={`Captura de ${p.title} en computador`}
          width="1440"
          height="900"
          loading="lazy"
          decoding="async"
          className="block aspect-[16/10] w-full object-cover object-top"
        />
      </figure>
      {/* Celular */}
      <img
        src={p.images.mobile}
        alt={`Captura de ${p.title} en celular`}
        width="780"
        height="1688"
        loading="lazy"
        decoding="async"
        className={`absolute bottom-0 w-[27%] max-w-[170px] rounded-[10px] border-[2px] sm:w-[24%] sm:rounded-[14px] sm:border-[3px] border-ink bg-ink object-cover shadow-[0_24px_40px_-20px_rgba(18,18,17,0.6)] ${
          flip ? "left-2 sm:left-[-3%]" : "right-2 sm:right-[-3%]"
        }`}
      />
    </div>
  )
}

export default function Work() {
  return (
    <section id="portafolio" aria-labelledby="portafolio-title" className="border-t border-line bg-paper-2 py-16 sm:py-28 lg:py-36">
      <div className="wrap">
        <p className="rubric text-mute" data-reveal>
          § 02 · Proyectos
        </p>
        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="portafolio-title" className="t-h2 max-w-[14ch] lg:col-span-7" data-reveal>
            Sistemas reales, funcionando hoy
          </h2>
          <p className="t-lead max-w-[46ch] text-mute lg:col-span-5" data-reveal style={{ "--d": 1 }}>
            No son maquetas: son negocios que ya operan con software de NeXo. Entra y pruébalos tú mismo.
          </p>
        </div>

        <div className="mt-12 grid gap-20 sm:mt-16 sm:gap-28 lg:mt-24 lg:gap-36">
          {real.map((p, i) => {
            const flip = i % 2 === 1
            return (
              <article key={p.id} aria-labelledby={`${p.id}-t`} className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                {/* Celular: el nombre del proyecto va antes de las capturas */}
                <div className="lg:hidden" aria-hidden="true">
                  <div className="flex items-center gap-3">
                    <span className="t-mono text-mute">
                      {pad(i + 1)} / {pad(real.length)}
                    </span>
                    <span className="h-px flex-1 bg-line-strong" />
                    <span className="t-mono inline-flex items-center gap-2 text-mute">
                      <span className="h-2 w-2 rounded-full" style={{ background: p.glow }} />
                      {p.sector}
                    </span>
                  </div>
                  <p className="t-h3 mt-4 text-[2.3rem]">{p.title}</p>
                  <p className="mt-1 text-[0.95rem] text-mute">{p.category}</p>
                </div>
                <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`} data-reveal>
                  <Screens p={p} flip={flip} />
                </div>

                <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`} data-reveal style={{ "--d": 1 }}>
                  <div className="hidden items-center gap-3 lg:flex">
                    <span className="t-mono text-mute">
                      {pad(i + 1)} / {pad(real.length)}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
                    <span className="t-mono inline-flex items-center gap-2 text-mute">
                      <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: p.glow }} />
                      {p.sector}
                    </span>
                  </div>

                  <h3 id={`${p.id}-t`} className="t-h3 mt-6 text-[clamp(2.2rem,1.6rem+2.4vw,3.6rem)] max-lg:sr-only">
                    {p.title}
                  </h3>
                  <p className="mt-2 hidden text-[0.98rem] text-mute lg:block">{p.category}</p>

                  <dl className="grid gap-5 lg:mt-8">
                    <div>
                      <dt className="t-mono text-signal-deep">El reto</dt>
                      <dd className="mt-1.5 text-[1.02rem] leading-relaxed text-ink-2">{p.problem}</dd>
                    </div>
                    <div>
                      <dt className="t-mono text-signal-deep">Lo que construimos</dt>
                      <dd className="mt-1.5 text-[1.02rem] leading-relaxed text-ink-2">{p.description}</dd>
                    </div>
                  </dl>

                  <ul className="mt-7 border-t border-line-strong">
                    {p.highlights.map((h, n) => (
                      <li key={h} className="flex gap-4 border-b border-line-strong py-3 text-[0.98rem]">
                        <span className="t-mono pt-0.5 text-mute">{String.fromCharCode(97 + n)}.</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <p className="t-mono mt-5 normal-case text-mute">{p.tags.join(" · ")}</p>

                  <a href={p.link} target="_blank" rel="noreferrer" className="btn btn-ink mt-8 w-full sm:w-auto">
                    Ver sistema en vivo
                    <ArrowUpRightIcon className="arrow h-4 w-4" />
                    <span className="sr-only">: {p.title} (pestaña nueva)</span>
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        {placeholder && (
          <div
            className="crop mt-24 grid gap-8 border border-dashed border-line-strong p-6 sm:p-12 lg:mt-36 lg:grid-cols-12 lg:items-center lg:p-16"
            data-reveal
          >
            <div className="lg:col-span-8">
              <p className="t-mono text-signal-deep">
                {pad(real.length + 1)} · {placeholder.category}
              </p>
              <h3 className="t-h3 mt-4 text-[clamp(2.2rem,1.6rem+2.4vw,3.6rem)]">{placeholder.title}</h3>
              <p className="t-lead mt-4 max-w-[48ch] text-mute">{placeholder.description}</p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-ink w-full sm:w-auto">
                <WhatsAppIcon className="h-5 w-5" />
                Empecemos el tuyo
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

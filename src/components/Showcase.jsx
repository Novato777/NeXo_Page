import { Fragment, useLayoutEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { projects } from "../data/projects"
import { whatsappLink } from "../data/site"
import { ArrowUpRightIcon, CheckIcon, WhatsAppIcon } from "./Icons"

gsap.registerPlugin(ScrollTrigger)

/* Laptop + celular con las capturas reales del sistema */
function DeviceStage({ p }) {
  return (
    <div className="device-stage relative h-full min-h-[260px] w-full">
      <div className="absolute inset-0 lg:inset-x-0 lg:bottom-auto lg:top-1/2 lg:aspect-[16/12] lg:-translate-y-1/2">
      {/* Laptop */}
      <div className="device-laptop absolute left-[2%] right-[11%] top-[7%] sm:left-[4%] lg:top-[10%]">
        <div className="rounded-t-[14px] border border-white/10 bg-[#04060b] p-[1.4%] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-graphite">
            <img
              src={p.images.desktop}
              alt={`Captura de ${p.title} en computador`}
              width={1440}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
        <div className="relative -mx-[5%] h-[clamp(8px,1.4vw,16px)] rounded-b-[14px] bg-gradient-to-b from-[#2b3754] to-[#121a2c]">
          <span className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-md bg-[#0b1222]" />
        </div>
      </div>

      {/* Celular */}
      <div className="device-phone absolute bottom-[4%] right-[2%] w-[24%] min-w-[92px] max-w-[190px]">
        <div className="rounded-[clamp(16px,2.4vw,30px)] border border-white/15 bg-[#04060b] p-[5%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.95)]">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[clamp(12px,1.9vw,24px)] bg-graphite">
            <img
              src={p.images.mobile}
              alt={`Captura de ${p.title} en celular`}
              width={780}
              height={1688}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

function ProjectCard({ p, i }) {
  const name = p.title
  return (
    <article
      id={`proyecto-${p.id}`}
      aria-labelledby={`proyecto-${p.id}-t`}
      className="stack-card mb-6"
      style={{ "--i": i }}
    >
      <div className="stack-inner relative flex flex-col overflow-hidden rounded-[24px] bg-[#0a1120] text-snow shadow-[0_50px_100px_-50px_rgba(10,16,32,0.85)] ring-1 ring-white/[0.06] sm:rounded-[30px]">
          {/* Luz del proyecto */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[10%] -top-[30%] h-[90%] w-[70%] rounded-full opacity-40 blur-[90px]"
            style={{ background: `radial-gradient(closest-side, ${p.glow}, transparent)` }}
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,178,230,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,178,230,0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_left,#000,transparent_70%)]" />

          <div className="relative flex flex-1 flex-col lg:grid lg:grid-cols-12">
            {/* Dispositivos */}
            <div className="relative order-1 aspect-[16/11] sm:aspect-[16/10] lg:order-2 lg:col-span-6 lg:aspect-auto xl:col-span-7">
              <DeviceStage p={p} />
            </div>

            {/* Información */}
            <div className="relative order-2 flex flex-col gap-4 p-5 pt-1 sm:gap-5 sm:p-9 sm:pt-4 lg:order-1 lg:col-span-6 lg:justify-center lg:gap-4 lg:p-10 lg:pr-4 xl:col-span-5 xl:gap-5 xl:p-12 xl:pr-4">
              <p className="inline-flex items-center gap-2.5 text-[0.9rem] font-medium text-haze">
                <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: p.glow, boxShadow: `0 0 14px ${p.glow}` }} />
                {p.category}
              </p>
              <h3 id={`proyecto-${p.id}-t`} translate="no" className="text-[clamp(1.85rem,1.3rem+2vw,3.1rem)] font-[760] leading-[1] tracking-[-0.035em] [font-stretch:114%] lg:text-[clamp(2rem,0.9rem+1.8vw,3.1rem)]">
                {name}
              </h3>

              <div className="grid gap-4">
                <div>
                  <p className="text-[0.8rem] font-semibold text-dim">El reto</p>
                  <p className="mt-1 text-[0.98rem] leading-relaxed text-haze xl:text-[1rem]">{p.problem}</p>
                </div>
                <div>
                  <p className="text-[0.8rem] font-semibold text-dim">Lo que construimos</p>
                  <p className="mt-1 text-[0.98rem] leading-relaxed text-snow xl:text-[1rem]">{p.description}</p>
                </div>
              </div>

              <ul className="grid gap-2">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-[0.95rem] text-snow">
                    <CheckIcon className="h-4 w-4 shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>

              <ul aria-label="Tecnologías" className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-[0.78rem] text-haze">
                    {t}
                  </li>
                ))}
              </ul>

              <div data-fab-avoid className="flex flex-col items-stretch gap-2 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn min-h-12 bg-snow px-5 text-ink hover:bg-white"
                >
                  Ver sistema en vivo
                  <ArrowUpRightIcon className="h-4 w-4" />
                  <span className="sr-only">(abre {name} en una pestaña nueva)</span>
                </a>
                <span translate="no" className="t-mono truncate text-center text-[0.78rem] text-dim sm:text-left">
                  {p.domain}
                </span>
              </div>
            </div>
          </div>

        {/* Oscurecido al apilarse */}
        <div aria-hidden="true" className="stack-shade pointer-events-none absolute inset-0 bg-[#05070d] opacity-0" />
      </div>
    </article>
  )
}

function NextProjectCard({ p, i }) {
  return (
    <article id={`proyecto-${p.id}`} aria-labelledby={`proyecto-${p.id}-t`} className="stack-cta relative z-10" style={{ "--i": i }}>
      <div className="relative overflow-hidden rounded-[24px] border-2 border-dashed border-[#b8c4d8] bg-cloud p-6 text-ink shadow-[0_-30px_60px_-40px_rgba(10,16,32,0.35)] sm:rounded-[30px] sm:p-12 lg:p-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-electric/10 blur-3xl" />
          <div className="relative flex flex-col items-center gap-7 text-center lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:text-left">
            <div>
              <p className="text-[0.92rem] font-medium text-ink-soft">{p.category}</p>
              <h3 id={`proyecto-${p.id}-t`} className="mt-3 text-[clamp(2rem,1.4rem+2.4vw,3.4rem)] font-[760] leading-[1] tracking-[-0.035em] [font-stretch:114%]">
                {p.title}
              </h3>
              <p className="mx-auto mt-4 max-w-[46ch] text-[1.05rem] leading-relaxed text-ink-soft sm:text-[1.08rem] lg:mx-0">{p.description}</p>
            </div>
            <a href={whatsappLink} target="_blank" rel="noreferrer" data-fab-avoid className="btn btn-primary w-full shrink-0 sm:w-auto">
              <WhatsAppIcon className="h-5 w-5" />
              Hablemos de tu proyecto
            </a>
          </div>
      </div>
    </article>
  )
}

export default function Showcase() {
  const listRef = useRef(null)

  // Alto real de cada tarjeta (--h): si alguna no cabe en la pantalla, el CSS
  // la pega más arriba para que se vea completa.
  useLayoutEffect(() => {
    const cards = [...listRef.current.querySelectorAll(".stack-card")]
    const ro = new ResizeObserver((entries) =>
      entries.forEach((e) => e.target.style.setProperty("--h", `${Math.round(e.target.offsetHeight)}px`))
    )
    cards.forEach((c) => ro.observe(c))
    return () => ro.disconnect()
  }, [])

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
      // Los marcadores nunca quedan fijos: sirven de referencia para el scroll.
      const marks = [...listRef.current.querySelectorAll(".stack-mark")]
      const cards = [...listRef.current.querySelectorAll(".stack-card")]
      // Misma fórmula que `top` en .stack-card (index.css)
      const stickyTop = (i) => {
        const base = 96 + i * 14
        const card = cards[i]
        return card ? Math.min(base, window.innerHeight - card.offsetHeight - 16) : base
      }
      cards.forEach((card, i) => {
        const nextMark = marks[i + 1]
        if (!nextMark) return
        const st = {
          trigger: nextMark,
          start: "top bottom",
          end: () => `top ${stickyTop(i + 1)}px`,
          scrub: true,
          invalidateOnRefresh: true,
        }
        gsap.to(card.querySelector(".stack-inner"), { scale: 0.92, ease: "none", scrollTrigger: st })
        gsap.to(card.querySelector(".stack-shade"), { opacity: 0.65, ease: "none", scrollTrigger: st })
      })
      // Leve parallax de los dispositivos dentro de cada tarjeta
      cards.forEach((card, i) => {
        const laptop = card.querySelector(".device-laptop")
        if (!laptop) return
        gsap.fromTo(laptop, { yPercent: 7 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: marks[i], start: "top bottom", end: "top 20%", scrub: true } })
      })
    })
    return () => mm.revert()
  }, [])

  const live = projects.filter((p) => p.link)
  const next = projects.find((p) => !p.link)

  return (
    <section id="portafolio" aria-labelledby="portafolio-title" className="on-light relative bg-porcelain pb-28 pt-8 text-ink sm:pb-36 lg:pb-56 lg:pt-16">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="head-center lg:col-span-7">
            <p className="t-kicker text-electric">Nuestro trabajo</p>
            <h2 id="portafolio-title" className="t-h2 mt-5 max-w-[15ch] text-ink">
              Proyectos reales, funcionando
            </h2>
            <p className="t-lead mt-5 max-w-[46ch] text-ink-soft">
              Sistemas y sitios que ya están en producción, hechos a la medida de cada negocio.
            </p>
          </div>
          <nav aria-label="Proyectos" className="lg:col-span-5">
            <ul className="grid gap-1 border-t border-line">
              {live.map((p) => (
                <li key={p.id} className="border-b border-line">
                  <a href={`#proyecto-${p.id}`} className="group flex items-center gap-3 py-3">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: p.glow }} />
                    <span translate="no" className="text-[1rem] font-semibold text-ink">
                      {p.title.replace("Sistema ", "")}
                    </span>
                    <span className="ml-auto hidden text-[0.88rem] text-ink-soft sm:inline">{p.sector}</span>
                    <ArrowUpRightIcon className="ml-auto h-4 w-4 rotate-90 text-ink-soft transition-transform duration-300 group-hover:translate-y-0.5 sm:ml-0" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div ref={listRef} className="stack-list mt-10 sm:mt-14 lg:mt-20">
          {live.map((p, i) => (
            <Fragment key={p.id}>
              <span aria-hidden="true" className="stack-mark block h-0" data-for={`proyecto-${p.id}`} />
              <ProjectCard p={p} i={i} />
            </Fragment>
          ))}
          {next && (
            <>
              <span aria-hidden="true" className="stack-mark block h-0" data-for={`proyecto-${next.id}`} />
              <NextProjectCard p={next} i={live.length} />
            </>
          )}
        </div>
      </div>
    </section>
  )
}

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import ServiceVisual from "./ServiceVisuals"
import { services } from "../../data/services"
import { liveProjects } from "../../data/projects"
import { whatsappLink } from "../../data/site"
import { HZ_QUERY, revealFocused, setHorizontal, updateActiveSection } from "../../lib/scroll"
import { WhatsAppIcon, ChevronLeftIcon, ChevronRightIcon, ArrowRightIcon } from "../Icons"

gsap.registerPlugin(ScrollTrigger)

// Composición de cada panel: no todos se arman igual.
const LAYOUT = {
  dashboard: "split",
  web: "split-rev",
  flow: "stack",
  hub: "split-rev",
  ux: "split",
  monitor: "split-rev",
}

function ServicePanel({ s, index, total }) {
  const layout = LAYOUT[s.visual]

  const text = (
    <>
      <p className="t-kicker text-azure">
        {s.kicker}
        <span className="sr-only">
          , servicio {index + 1} de {total}
        </span>
      </p>
      <h3 id={`${s.id}-t`} className="t-h3 mt-3 text-snow sm:mt-4 lg:text-[clamp(1.75rem,0.6rem+1.5vw,2.4rem)]">
        {s.title}
      </h3>
      <p className="mt-3 text-[1rem] leading-relaxed text-haze sm:mt-4 sm:text-[1.02rem]">
        {s.lead}
        {/* En celular basta con la frase principal: la tarjeta queda más corta */}
        <span className="hidden sm:inline"> {s.text}</span>
      </p>
      <ul className="mt-5 grid gap-2 sm:mt-6 sm:gap-2.5">
        {s.points.map((p) => (
          <li key={p} className="flex items-center gap-3 text-[0.96rem] text-snow sm:text-[0.98rem]">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal shadow-[0_0_10px_rgba(103,232,249,0.8)]" />
            {p}
          </li>
        ))}
      </ul>
      {s.proof && (
        <div className="mt-7 hidden lg:block">
          <p className="text-[0.85rem] text-dim">Lo construimos para</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {liveProjects.map((p) => (
              <li key={p.id}>
                <a
                  href={`#proyecto-${p.id}`}
                  translate="no"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 px-3.5 text-[0.85rem] font-medium text-haze transition-colors hover:border-white/30 hover:text-snow lg:min-h-9 lg:px-3"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: p.glow }} />
                  {p.title.replace("Sistema ", "")}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )

  // En el carrusel (celular y tablet) todas las ilustraciones miden lo mismo
  // y van arriba, para que las tarjetas queden alineadas entre sí.
  const auto = s.visual === "flow"
  const visual = (
    <div
      aria-hidden="true"
      className={`svc-visual relative w-full h-[220px] sm:h-[250px] ${auto ? "svc-visual--auto lg:h-auto" : "lg:h-[480px]"}`}
    >
      <ServiceVisual type={s.visual} />
    </div>
  )

  let body
  if (layout === "stack") {
    body = (
      <div className="flex flex-col gap-6 sm:gap-7 lg:gap-10">
        <div className="order-2 max-w-[640px] lg:order-1">{text}</div>
        <div className="order-1 lg:order-2">{visual}</div>
      </div>
    )
  } else {
    const reverse = layout === "split-rev"
    body = (
      <div className="flex flex-col gap-6 sm:gap-7 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className={`order-2 lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}>{text}</div>
        <div className={`order-1 lg:col-span-7 ${reverse ? "lg:order-1" : "lg:order-2"}`}>{visual}</div>
      </div>
    )
  }

  return (
    <article id={s.id} data-panel aria-labelledby={`${s.id}-t`} className={`svc-panel svc-panel--${s.size} relative`}>
      <div className="h-full w-full rounded-[24px] border border-white/[0.07] bg-white/[0.02] p-4 min-[360px]:p-5 sm:rounded-[26px] sm:p-6 lg:h-auto lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
        {body}
      </div>
      {/* Nodo del bus (recorrido horizontal) */}
      <span aria-hidden="true" className="svc-bus-node absolute bottom-[80px] left-[3.2vw] hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-white/30 bg-night transition-[background-color,box-shadow,border-color] duration-300" />
    </article>
  )
}

export default function Services() {
  const sectionRef = useRef(null)
  const rowRef = useRef(null)
  const trackRef = useRef(null)
  const bgRef = useRef(null)
  const fillRef = useRef(null)
  const hudNameRef = useRef(null)
  const hudIndexRef = useRef(null)
  const hudBarRef = useRef(null)
  const hintRef = useRef(null)
  const [mobileIndex, setMobileIndex] = useState(0)
  // Celular y tablet: la pista es un carrusel con scroll propio
  const [isCarousel, setIsCarousel] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023.98px)")
    const update = () => setIsCarousel(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // Recorrido horizontal (escritorio)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(HZ_QUERY, () => {
      const section = sectionRef.current
      const row = rowRef.current
      const panels = [...row.querySelectorAll(".svc-panel")]
      const nodes = panels.map((p) => p.querySelector(".svc-bus-node"))
      const distance = () => Math.max(0, row.offsetWidth - window.innerWidth)
      let offsets = []
      let current = -1

      const measure = () => {
        offsets = panels.map((p) => p.offsetLeft)
      }

      const update = (progress) => {
        const head = progress * distance() + window.innerWidth * 0.5
        if (fillRef.current) fillRef.current.style.transform = `scaleX(${Math.min(1, head / row.offsetWidth)})`
        let idx = -1
        offsets.forEach((x, i) => {
          const on = head >= x + window.innerWidth * 0.032
          nodes[i]?.classList.toggle("is-on", on)
          if (head >= x) idx = i
        })
        if (idx !== current) {
          current = idx
          const s = services[Math.max(0, idx)]
          if (hudNameRef.current) hudNameRef.current.textContent = idx < 0 ? "Servicios" : s.kicker
          if (hudIndexRef.current) hudIndexRef.current.textContent = `${String(Math.max(1, idx + 1)).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`
        }
        if (hudBarRef.current) hudBarRef.current.style.transform = `scaleX(${progress})`
        if (hintRef.current) hintRef.current.style.opacity = progress > 0.03 ? "0" : "1"
      }

      const tween = gsap.to(row, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            measure()
            update(self.progress)
          },
          onUpdate: (self) => {
            update(self.progress)
            updateActiveSection()
          },
        },
      })

      // La luz ambiental se desplaza más lento que el contenido (profundidad)
      gsap.to(bgRef.current, {
        xPercent: -38,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
      })

      // Cada ilustración se mueve un poco respecto a su texto
      panels.forEach((panel) => {
        const vis = panel.querySelector(".svc-visual")
        if (!vis) return
        gsap.fromTo(
          vis,
          { xPercent: 5 },
          {
            xPercent: -5,
            ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          }
        )
      })

      // Diseño UI/UX: el boceto se convierte en diseño final con el scroll
      const uxPanel = row.querySelector("#servicio-uxui")
      const uxViz = uxPanel?.querySelector(".viz")
      if (uxViz) {
        uxViz.setAttribute("data-scrub", "")
        const final = uxViz.querySelector(".ux-final")
        const scan = uxViz.querySelector(".ux-scan")
        ScrollTrigger.create({
          trigger: uxPanel,
          containerAnimation: tween,
          start: "left 70%",
          end: "center 45%",
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress
            final.style.clipPath = `inset(0 ${(1 - p) * 100}% 0 0)`
            scan.style.left = `${p * 100}%`
            scan.style.opacity = p > 0.01 && p < 0.99 ? "1" : "0"
          },
        })
      }

      setHorizontal({ section, st: tween.scrollTrigger, row, distance })
      const onFocus = (e) => {
        section.scrollLeft = 0
        revealFocused(e.target)
      }
      row.addEventListener("focusin", onFocus)

      return () => {
        row.removeEventListener("focusin", onFocus)
        setHorizontal(null)
        nodes.forEach((n) => n?.classList.remove("is-on"))
        if (uxViz) {
          uxViz.removeAttribute("data-scrub")
          uxViz.querySelector(".ux-final").style.clipPath = ""
          const scan = uxViz.querySelector(".ux-scan")
          scan.style.left = ""
          scan.style.opacity = ""
        }
      }
    })
    return () => mm.revert()
  }, [])

  // Las ilustraciones se animan solo cuando están en pantalla
  useEffect(() => {
    const vizs = [...sectionRef.current.querySelectorAll(".viz")]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-live", e.isIntersecting)),
      { threshold: 0.3 }
    )
    vizs.forEach((v) => io.observe(v))
    return () => io.disconnect()
  }, [])

  // Carrusel táctil (móvil y tablet)
  useEffect(() => {
    const track = trackRef.current
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const first = track.children[0]
        if (!first || track.scrollWidth <= track.clientWidth + 4) return
        const step = first.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 12)
        setMobileIndex(Math.min(services.length - 1, Math.round(track.scrollLeft / step)))
      })
    }
    track.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      track.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const goTo = (i) => {
    const track = trackRef.current
    const card = track.children[i]
    if (!card) return
    const pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft - pad, behavior: "smooth" })
  }

  return (
    <section
      ref={sectionRef}
      id="servicios"
      aria-labelledby="servicios-title"
      className="svc relative overflow-hidden bg-night pb-16 pt-16 sm:py-24 lg:py-32"
    >
      {/* Luz ambiental (se desplaza con el recorrido) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute inset-y-0 left-0 w-[220%] bg-[radial-gradient(38%_55%_at_14%_30%,rgba(37,99,235,0.22),transparent_70%),radial-gradient(30%_50%_at_46%_70%,rgba(124,92,255,0.16),transparent_70%),radial-gradient(34%_55%_at_80%_35%,rgba(56,189,248,0.16),transparent_70%)]"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-void to-transparent" />
      </div>

      <div ref={rowRef} className="svc-row">
        {/* Rejilla arquitectónica que viaja con el contenido */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(148,178,230,0.045)_1px,transparent_1px)] bg-[size:120px_100%] lg:block"
        />

        {/* Introducción */}
        <header className="svc-intro head-center wrap relative">
          <p className="t-kicker text-azure">Lo que hacemos</p>
          <h2 id="servicios-title" className="t-h2 mt-5 max-w-[16ch] text-snow lg:text-[clamp(2.4rem,1rem+2.6vw,3.5rem)]">
            Todo lo que tu negocio necesita para crecer
          </h2>
          <p className="t-lead mt-5 max-w-[46ch] text-haze">
            Desde la idea hasta el lanzamiento y más allá. Un solo equipo, soluciones completas.
          </p>
          <ol className="mt-8 hidden max-w-[420px] flex-col border-t border-white/[0.08] lg:flex">
            {services.map((s, i) => (
              <li key={s.id} className="border-b border-white/[0.08]">
                <a href={`#${s.id}`} className="group flex items-center gap-4 py-2.5 text-[0.98rem] text-haze transition-colors hover:text-snow">
                  <span className="t-mono text-[0.8rem] text-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{s.kicker}</span>
                  <ArrowRightIcon className="h-4 w-4 -translate-x-1 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ol>
        </header>

        {/* Paneles */}
        {/* En carrusel la pista se puede enfocar y recorrer con las flechas del teclado */}
        <div
          ref={trackRef}
          className="svc-track mt-8 sm:mt-10 lg:mt-14"
          {...(isCarousel
            ? { tabIndex: 0, role: "group", "aria-label": "Servicios: desliza o usa las flechas del teclado para ver más" }
            : {})}
        >
          {services.map((s, i) => (
            <ServicePanel key={s.id} s={s} index={i} total={services.length} />
          ))}
        </div>

        {/* Controles del carrusel (móvil y tablet) */}
        <div data-fab-avoid className="wrap mt-5 flex items-center justify-between gap-4 lg:hidden">
          <p className="t-mono text-[0.85rem] text-haze" aria-live="polite">
            <span className="text-snow">{String(mobileIndex + 1).padStart(2, "0")}</span> / {String(services.length).padStart(2, "0")}
            <span className="sr-only">: {services[mobileIndex].kicker}</span>
          </p>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {services.map((s, i) => (
              <span key={s.id} className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${i === mobileIndex ? "w-6 bg-signal" : "w-1.5 bg-white/20"}`} />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => goTo(Math.max(0, mobileIndex - 1))}
              disabled={mobileIndex === 0}
              aria-label="Servicio anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-snow transition-opacity disabled:opacity-30"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(Math.min(services.length - 1, mobileIndex + 1))}
              disabled={mobileIndex === services.length - 1}
              aria-label="Servicio siguiente"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-snow transition-opacity disabled:opacity-30"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Cierre */}
        <div className="svc-outro head-center wrap mt-14 lg:mt-24">
          <h3 className="t-h3 max-w-[18ch] text-snow">¿Tienes un proceso que te quita tiempo?</h3>
          <p className="t-lead mt-4 max-w-[44ch] text-haze">
            Cuéntanos cómo funciona tu negocio y te proponemos la solución. La primera asesoría es gratis.
          </p>
          <div data-fab-avoid className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center lg:justify-start">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary">
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              Cuéntanos tu idea
            </a>
            <a href="#portafolio" className="btn btn-ghost">
              Ver proyectos reales
            </a>
          </div>
        </div>

        {/* Bus de circuito que une los servicios */}
        <div aria-hidden="true" className="svc-bus pointer-events-none absolute inset-x-0 bottom-[84px] h-px bg-white/[0.08]">
          <div ref={fillRef} className="h-full origin-left bg-gradient-to-r from-electric via-azure to-signal" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>

      {/* Indicador de progreso (recorrido horizontal) */}
      <div aria-hidden="true" className="svc-hud pointer-events-none absolute inset-x-0 bottom-6 z-10">
        <div className="wrap flex items-center gap-6">
          <span ref={hudIndexRef} className="t-mono text-[0.8rem] text-haze">
            01 / 06
          </span>
          <span ref={hudNameRef} className="min-w-[180px] text-[0.9rem] font-semibold text-snow">
            Servicios
          </span>
          <span className="relative h-px flex-1 bg-white/10">
            <span ref={hudBarRef} className="absolute inset-0 origin-left bg-signal/70" style={{ transform: "scaleX(0)" }} />
          </span>
          <span ref={hintRef} className="flex items-center gap-2 text-[0.82rem] text-dim transition-opacity duration-500">
            Sigue bajando para recorrer
            <ArrowRightIcon className="h-4 w-4 text-signal" />
          </span>
        </div>
      </div>
    </section>
  )
}

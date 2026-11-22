import { useLayoutEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ChatIcon, PenIcon, CodeIcon, LifebuoyIcon, CheckIcon } from "./Icons"

gsap.registerPlugin(ScrollTrigger)

const PHASES = [
  {
    title: "Entendemos tu negocio",
    text: "Entendemos tu negocio, tus objetivos y a quién le hablas. Definimos juntos el alcance.",
    gets: "Alcance claro y propuesta",
    Icon: ChatIcon,
  },
  {
    title: "Diseñamos la solución",
    text: "Prototipamos la solución: estructura, interfaz y experiencia, antes de escribir código.",
    gets: "Pantallas para revisar y aprobar",
    Icon: PenIcon,
  },
  {
    title: "Construimos",
    text: "Construimos con tecnologías modernas, con avances visibles y comunicación constante.",
    gets: "Avances que puedes probar",
    Icon: CodeIcon,
  },
  {
    title: "Lanzamos y acompañamos",
    text: "Lanzamos, capacitamos a tu equipo y seguimos acompañándote con mejoras y soporte.",
    gets: "Sistema en línea y equipo capacitado",
    Icon: LifebuoyIcon,
  },
]

const pad = (n) => String(n).padStart(2, "0")

export default function Process() {
  const listRef = useRef(null)
  const fillRef = useRef(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const list = listRef.current
    const items = [...list.querySelectorAll(".phase")]
    const ctx = gsap.context(() => {
      // La fase activa es la que cruza el 55% de la pantalla (estado, no animación)
      items.forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        })
      })

      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          fillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: list, start: "top 55%", end: "bottom 55%", scrub: true },
          }
        )
        items.forEach((item) => {
          gsap.from(item.querySelector(".phase-card"), {
            opacity: 0,
            y: 28,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: item, start: "top 85%" },
          })
        })
      })
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(fillRef.current, { scaleY: 1 })
      })
    }, list)
    return () => ctx.revert()
  }, [])

  return (
    <section id="proceso" aria-labelledby="proceso-title" className="sheet on-light bg-porcelain pb-16 pt-20 text-ink sm:pt-28 lg:pb-24 lg:pt-36">
      <div className="wrap grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="head-center lg:sticky lg:top-32">
            <p className="t-kicker text-electric">Cómo trabajamos</p>
            <h2 id="proceso-title" className="t-h2 mt-5 max-w-[14ch] text-ink">
              Un proceso claro, de principio a fin
            </h2>
            <p className="t-lead mt-5 max-w-[40ch] text-ink-soft">
              Sin sorpresas ni tecnicismos. Sabes en qué etapa vamos en todo momento.
            </p>

            {/* Indicador de fase (escritorio) */}
            <div aria-hidden="true" className="mt-12 hidden lg:block">
              <div className="flex items-baseline gap-3">
                <span className="t-mono text-[4.6rem] font-medium leading-none tracking-tight text-ink">{pad(active + 1)}</span>
                <span className="t-mono text-[1rem] text-ink-soft">/ {pad(PHASES.length)}</span>
              </div>
              <p className="mt-3 text-[1.15rem] font-semibold text-ink">{PHASES[active].title}</p>
              <div className="mt-5 grid max-w-[320px] grid-cols-4 gap-1.5">
                {PHASES.map((p, i) => (
                  <span key={p.title} className={`h-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-electric" : "bg-line"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          {/* Riel y avance */}
          <span aria-hidden="true" className="absolute bottom-8 left-[17px] top-8 w-[2px] rounded-full bg-line sm:left-[21px]" />
          <span
            ref={fillRef}
            aria-hidden="true"
            className="absolute bottom-8 left-[17px] top-8 w-[2px] origin-top rounded-full bg-gradient-to-b from-electric via-azure to-signal sm:left-[21px]"
          />
          <ol ref={listRef} className="relative">

          {PHASES.map((p, i) => {
            const Icon = p.Icon
            const reached = i <= active
            const current = i === active
            return (
              <li key={p.title} className="phase relative pb-6 pl-12 last:pb-0 sm:pb-14 sm:pl-20">
                <span
                  aria-hidden="true"
                  className={`t-mono absolute left-0 top-6 flex h-9 w-9 items-center justify-center rounded-full border-2 text-[0.78rem] font-medium transition-colors duration-500 sm:top-8 sm:h-11 sm:w-11 sm:text-[0.85rem] ${
                    reached ? "border-electric bg-electric text-white" : "border-line bg-cloud text-ink-soft"
                  } ${current ? "shadow-[0_0_0_6px_rgba(37,99,235,0.14)]" : ""}`}
                >
                  {pad(i + 1)}
                </span>
                <div
                  className={`phase-card rounded-[22px] border bg-white p-5 transition-[border-color,box-shadow] duration-500 sm:rounded-[26px] sm:p-8 ${
                    current ? "border-electric/30 shadow-[0_30px_70px_-40px_rgba(37,99,235,0.55)]" : "border-line shadow-[0_20px_50px_-45px_rgba(10,16,32,0.5)]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-500 ${current ? "bg-electric text-white" : "bg-porcelain text-electric"}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[0.88rem] font-medium text-ink-soft">
                      Fase {i + 1} de {PHASES.length}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[1.42rem] font-bold leading-tight tracking-[-0.02em] text-ink [font-stretch:108%] sm:mt-5 sm:text-[1.6rem]">{p.title}</h3>
                  <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft sm:text-[1.02rem]">{p.text}</p>
                  <p className="mt-5 inline-flex items-start gap-2.5 rounded-2xl bg-porcelain px-4 py-2.5 text-[0.92rem] leading-snug text-ink sm:mt-6 sm:rounded-full sm:py-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                    <span>
                      <span className="text-ink-soft">Recibes:</span> {p.gets}
                    </span>
                  </p>
                </div>
              </li>
            )
          })}
          </ol>
        </div>
      </div>
    </section>
  )
}

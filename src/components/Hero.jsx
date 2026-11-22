import { useLayoutEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import NexoCore from "./NexoCore"
import { whatsappLink } from "../data/site"
import { liveProjects } from "../data/projects"
import { WhatsAppIcon, ArrowDownIcon, CheckIcon } from "./Icons"

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function Hero() {
  const rootRef = useRef(null)
  const titleRef = useRef(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    const q = gsap.utils.selector(root)
    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Titular: cada línea sube desde una máscara
      const split = SplitText.create(titleRef.current, {
        type: "lines",
        mask: "lines",
        linesClass: "hero-line",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.15,
            stagger: 0.09,
            ease: "expo.out",
            delay: 0.15,
          }),
      })

      gsap.from(q(".hero-in"), {
        opacity: 0,
        y: 18,
        duration: 0.9,
        stagger: 0.08,
        ease: "expo.out",
        delay: 0.55,
      })

      // Salida suave al hacer scroll
      gsap.to(q(".hero-core"), {
        yPercent: -9,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      })
      gsap.to(q(".hero-floor"), {
        yPercent: 14,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      })

      return () => split.revert()
    })
    return () => mm.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      id="inicio"
      aria-labelledby="hero-title"
      className="grain relative isolate overflow-hidden bg-void"
    >
      {/* Luz y piso */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-12%] top-[-18%] h-[85%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.32),rgba(124,92,255,0.10)_55%,transparent)] blur-2xl" />
        <div className="absolute left-[-20%] top-[30%] h-[60%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.10),transparent)] blur-2xl" />
        <div className="hero-floor grid-floor" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void" />
      </div>

      <div className="wrap grid min-h-[100svh] grid-cols-1 items-center gap-10 pb-10 pt-28 sm:gap-12 sm:pt-32 lg:grid-cols-12 lg:gap-6 lg:pb-20">
        {/* Mensaje (centrado en celular y tablet) */}
        <div className="head-center relative z-10 lg:col-span-6">
          <h1
            ref={titleRef}
            id="hero-title"
            className="t-display max-w-[14ch] text-[clamp(2.6rem,1.15rem+4.7vw,5.5rem)] text-snow"
          >
            Creamos el software que mueve tu negocio
          </h1>

          <p className="hero-in t-lead mt-6 max-w-[560px] text-haze">
            Sistemas a medida, páginas web, automatizaciones e integraciones para negocios que quieren crecer.
            Y servicio técnico para tus computadores e impresoras, para que nada se detenga.
          </p>

          <div className="hero-in mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:justify-center lg:justify-start">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-primary">
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              Cotizar mi proyecto
            </a>
            <a href="#portafolio" className="btn btn-ghost">
              Ver sistemas en funcionamiento
            </a>
          </div>

          <ul className="hero-in mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.95rem] text-haze lg:justify-start">
            <li className="inline-flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-signal" />
              Primera asesoría gratis
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-signal" />
              Te respondemos por WhatsApp
            </li>
          </ul>

          {/* Prueba real */}
          <div className="hero-in mt-10 border-t border-white/[0.08] pt-6 lg:mt-14">
            <p className="text-[0.88rem] font-medium text-dim">Sistemas nuestros en producción</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
              {liveProjects.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#proyecto-${p.id}`}
                    translate="no"
                    className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/[0.09] bg-white/[0.025] px-4 text-[0.92rem] font-semibold text-snow transition-colors hover:border-white/25 hover:bg-white/[0.06] lg:min-h-10 lg:px-3.5"
                  >
                    <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: p.glow, boxShadow: `0 0 12px ${p.glow}` }} />
                    {p.title.replace("Sistema ", "")}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Núcleo */}
        <div className="hero-core relative mx-auto w-full max-w-[540px] lg:col-span-6 lg:max-w-none">
          <NexoCore />
        </div>
      </div>

      {/* Indicador de scroll (escritorio) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center lg:flex">
        <span className="hero-in flex items-center gap-2 text-[0.8rem] font-medium text-dim">
          <ArrowDownIcon className="h-4 w-4 text-signal/70" />
          Desliza para explorar
        </span>
      </div>
    </section>
  )
}

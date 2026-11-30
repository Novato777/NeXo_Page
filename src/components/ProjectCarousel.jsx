import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { ArrowUpRightIcon } from "./Icons"
import { REDUCED_QUERY } from "../lib/scroll"

// Velocidades en px/s. Negativo = el contenido avanza de derecha a izquierda.
const BASE = -45
const HOVER = BASE * 0.35 // al pasar el cursor frena, pero no se detiene
const MAX = 4000
const EASE = 2.2 // qué tan rápido vuelve a la velocidad normal después de un empujón
const DRAG_THRESHOLD = 6

function Card({ p, hidden }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="w-[230px] shrink-0 border-r border-line sm:w-[250px]"
    >
      <a
        href={p.link}
        target="_blank"
        rel="noreferrer"
        draggable="false"
        tabIndex={hidden ? -1 : undefined}
        className="group flex h-full flex-col gap-3 p-4 transition-colors hover:bg-card lg:p-5"
      >
        <span className="relative block aspect-[16/10] overflow-hidden rounded-[3px] border border-line bg-paper-2">
          <img
            src={p.images.desktop}
            alt=""
            draggable="false"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </span>
        <span className="flex items-start justify-between gap-2">
          <span className="min-w-0">
            <span className="block truncate font-medium leading-tight">{p.title}</span>
            <span className="t-mono mt-1 block truncate text-mute">{p.sector}</span>
          </span>
          <ArrowUpRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-mute transition-colors group-hover:text-signal-deep" />
        </span>
        {!hidden && <span className="sr-only">(abre {p.domain} en una pestaña nueva)</span>}
      </a>
    </li>
  )
}

export default function ProjectCarousel({ projects, className = "" }) {
  const viewport = useRef(null)
  const track = useRef(null)
  const firstSet = useRef(null)
  const [copies, setCopies] = useState(2)

  // Cuántas copias hacen falta para cubrir siempre el ancho visible
  useLayoutEffect(() => {
    const measure = () => {
      const setW = firstSet.current?.offsetWidth || 1
      const vw = viewport.current?.offsetWidth || 0
      setCopies(Math.max(2, Math.ceil(vw / setW) + 1))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(viewport.current)
    ro.observe(firstSet.current)
    return () => ro.disconnect()
  }, [projects.length])

  useEffect(() => {
    const vp = viewport.current
    const el = track.current
    const reduced = window.matchMedia(REDUCED_QUERY).matches
    const base = reduced ? 0 : BASE
    const slow = reduced ? 0 : HOVER

    let x = 0
    let v = base
    const canHover = window.matchMedia("(hover: hover)").matches
    let visible = true
    let raf = 0
    let last = performance.now()
    const drag = { id: null, startX: 0, lastX: 0, lastT: 0, moved: false, v: 0 }

    const setW = () => firstSet.current?.offsetWidth || 1
    const render = () => {
      const w = setW()
      x = ((x % w) + w) % w - w // siempre en (-w, 0]
      el.style.transform = `translate3d(${x}px,0,0)`
    }

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (drag.id === null) {
        const hover = canHover && vp.matches(":hover")
        const focus = !!vp.querySelector(":focus-visible") // navegación con teclado
        const target = hover || focus ? slow : base
        v += (target - v) * (1 - Math.exp(-dt * EASE))
        x += v * dt
        render()
      }
      raf = visible ? requestAnimationFrame(tick) : 0
    }
    const start = () => {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }

    // Arrastre con mouse o dedo (con inercia al soltar)
    const onDown = (e) => {
      if (e.button !== 0) return
      drag.id = e.pointerId
      drag.startX = drag.lastX = e.clientX
      drag.lastT = performance.now()
      drag.moved = false
      drag.v = 0
    }
    const onMove = (e) => {
      if (e.pointerId !== drag.id) return
      const now = performance.now()
      const dx = e.clientX - drag.lastX
      if (!drag.moved && Math.abs(e.clientX - drag.startX) > DRAG_THRESHOLD) {
        drag.moved = true
        vp.setPointerCapture(e.pointerId)
        vp.dataset.dragging = ""
      }
      if (drag.moved) {
        x += dx
        render()
        const dt = Math.max(1, now - drag.lastT) / 1000
        drag.v = drag.v * 0.6 + (dx / dt) * 0.4
      }
      drag.lastX = e.clientX
      drag.lastT = now
    }
    const onUp = (e) => {
      if (e.pointerId !== drag.id) return
      if (drag.moved) {
        // Si soltó quieto, retoma desde la velocidad normal; si lo lanzó, conserva el impulso
        const idle = performance.now() - drag.lastT > 80
        v = idle ? base : Math.max(-MAX, Math.min(MAX, drag.v))
        delete vp.dataset.dragging
      }
      drag.id = null
    }
    // Un arrastre no debe abrir el enlace
    const onClick = (e) => {
      if (drag.moved) {
        e.preventDefault()
        e.stopPropagation()
        drag.moved = false
      }
    }
    // Trackpad / rueda horizontal: empuja el carrusel
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      v = Math.max(-MAX, Math.min(MAX, v - e.deltaX * 6))
    }


    vp.addEventListener("pointerdown", onDown)
    vp.addEventListener("pointermove", onMove)
    vp.addEventListener("pointerup", onUp)
    vp.addEventListener("pointercancel", onUp)
    vp.addEventListener("click", onClick, true)
    vp.addEventListener("wheel", onWheel, { passive: false })

    // Fuera de pantalla no gasta batería
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    io.observe(vp)
    start()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      vp.removeEventListener("pointerdown", onDown)
      vp.removeEventListener("pointermove", onMove)
      vp.removeEventListener("pointerup", onUp)
      vp.removeEventListener("pointercancel", onUp)
      vp.removeEventListener("click", onClick, true)
      vp.removeEventListener("wheel", onWheel)
    }
  }, [])

  return (
    <div
      ref={viewport}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Sistemas en producción"
      className={`relative cursor-grab touch-pan-y select-none overflow-hidden data-[dragging]:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] ${className}`}
    >
      <div ref={track} className="flex w-max will-change-transform">
        {Array.from({ length: copies }, (_, c) => (
          <ul key={c} ref={c === 0 ? firstSet : undefined} className="flex" aria-hidden={c > 0 || undefined}>
            {projects.map((p) => (
              <Card key={p.id} p={p} hidden={c > 0} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

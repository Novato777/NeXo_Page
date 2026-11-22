// Navegación y scroll de la landing.
//
// La sección de servicios se recorre en horizontal en escritorio (GSAP pin),
// así que un ancla #id normal no sirve: el navegador no sabe cuánto hay que
// desplazar en vertical para que un panel quede a la vista. Este módulo
// centraliza ese cálculo para la barra superior, el menú móvil, el footer
// y el foco por teclado.

import { useSyncExternalStore } from "react"

// Mismo criterio que el CSS (.svc-*) en index.css. Si cambias uno, cambia el otro.
export const HZ_QUERY =
  "(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)"
export const REDUCED_QUERY = "(prefers-reduced-motion: reduce)"

export const SECTION_IDS = [
  "inicio",
  "servicios",
  "servicio-tecnico",
  "proceso",
  "portafolio",
  "contacto",
]

let lenis = null
let horizontal = null // { section, st, row, distance() }

export const setLenis = (instance) => {
  lenis = instance
}
export const getLenis = () => lenis
export const setHorizontal = (h) => {
  horizontal = h
}

export const prefersReducedMotion = () => window.matchMedia(REDUCED_QUERY).matches

function scrollWindowTo(y, immediate) {
  const top = Math.max(0, Math.round(y))
  if (lenis) {
    lenis.scrollTo(top, { immediate, duration: 1.15 })
  } else {
    window.scrollTo({ top, behavior: immediate || prefersReducedMotion() ? "auto" : "smooth" })
  }
}

// Desplazamiento horizontal (px) que pone `el` a la vista dentro de la fila.
function horizontalOffsetFor(el) {
  const { row, distance } = horizontal
  const rowRect = row.getBoundingClientRect()
  const panel = el.closest("[data-panel]") || el
  const rect = panel.getBoundingClientRect()
  const left = rect.left - rowRect.left
  // Los paneles se alinean a la izquierda; los elementos sueltos se centran.
  const centered = !el.closest("[data-panel]") || rect.width < window.innerWidth * 0.5
  const x = centered ? left - (window.innerWidth - rect.width) / 2 : left
  return Math.min(Math.max(x, 0), distance())
}

export function scrollToSection(id, { immediate = false } = {}) {
  const el = document.getElementById(id)
  if (!el) return false
  if (id === "inicio") {
    scrollWindowTo(0, immediate)
    return true
  }

  if (horizontal) {
    if (el === horizontal.section) {
      scrollWindowTo(horizontal.st.start, immediate)
      return true
    }
    if (horizontal.row.contains(el)) {
      scrollWindowTo(horizontal.st.start + horizontalOffsetFor(el), immediate)
      return true
    }
  }
  // Elementos fijos (sticky) mienten sobre su posición cuando ya están pegados:
  // si tienen un marcador en el flujo normal, se usa ese.
  const mark = document.querySelector(`[data-for="${id}"]`)
  const ref = mark || el
  let offset = 0
  if (mark) {
    offset = 96
    // Una tarjeta más alta que la pantalla se pega más arriba (ver .stack-card)
    if (getComputedStyle(el).position === "sticky") {
      offset = Math.max(16, Math.min(96, window.innerHeight - el.offsetHeight - 16))
    }
  }
  const y = ref.getBoundingClientRect().top + window.scrollY - offset
  scrollWindowTo(y, immediate)
  return true
}

// Lleva a la vista el elemento que recibe foco con teclado dentro de la fila.
export function revealFocused(target) {
  if (!horizontal || !horizontal.row.contains(target)) return
  const y = horizontal.st.start + horizontalOffsetFor(target)
  if (Math.abs(window.scrollY - y) > 4) scrollWindowTo(y, true)
}

// Bloquea/desbloquea el scroll de la página (menú móvil).
export function lockScroll(locked) {
  document.documentElement.style.overflow = locked ? "hidden" : ""
  if (lenis) locked ? lenis.stop() : lenis.start()
}

// ===== Sección activa (para resaltar la navegación) =====
let active = "inicio"
const listeners = new Set()

export function updateActiveSection() {
  const x = window.innerWidth / 2
  const y = window.innerHeight * 0.42
  let next = active
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id)
    if (!el) continue
    const r = el.getBoundingClientRect()
    if (r.left <= x && r.right >= x && r.top <= y && r.bottom >= y) {
      next = id
      break
    }
  }
  if (window.scrollY < 40) next = "inicio"
  if (next !== active) {
    active = next
    listeners.forEach((l) => l())
  }
}

const subscribe = (cb) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export const useActiveSection = () => useSyncExternalStore(subscribe, () => active)

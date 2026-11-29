// Navegación de la landing: sección activa, bloqueo de scroll y
// apariciones al entrar en pantalla. El desplazamiento a las anclas lo hace
// el navegador (scroll-behavior: smooth + scroll-margin-top en index.css).

import { useSyncExternalStore } from "react"

export const REDUCED_QUERY = "(prefers-reduced-motion: reduce)"

export const SECTION_IDS = ["inicio", "servicios", "portafolio", "servicio-tecnico", "proceso", "preguntas", "contacto"]

// Bloquea/desbloquea el scroll de la página (menú móvil).
export function lockScroll(locked) {
  document.documentElement.style.overflow = locked ? "hidden" : ""
}

// ===== Sección activa (para resaltar la navegación) =====
let active = "inicio"
const listeners = new Set()

function computeActive() {
  const y = window.innerHeight * 0.4
  let next = "inicio"
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id)
    if (!el) continue
    const r = el.getBoundingClientRect()
    if (r.top <= y && r.bottom >= y) {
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

export function watchActiveSection() {
  let raf = 0
  const onScroll = () => {
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(computeActive)
  }
  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", onScroll)
  onScroll()
  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener("scroll", onScroll)
    window.removeEventListener("resize", onScroll)
  }
}

const subscribe = (cb) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export const useActiveSection = () => useSyncExternalStore(subscribe, () => active)

// ===== Apariciones =====
// Marca con data-reveal (y opcionalmente style={{ "--d": n }} para escalonar).
export function watchReveals(root = document) {
  if (window.matchMedia(REDUCED_QUERY).matches || !("IntersectionObserver" in window)) return () => {}
  document.documentElement.classList.add("js-reveal")
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in")
          io.unobserve(e.target)
        }
      })
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  )
  root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el))
  return () => io.disconnect()
}

// ===== Preselección de servicio en el formulario de contacto =====
export const SERVICE_EVENT = "nexo:servicio"
export function pickService(option) {
  window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: option }))
}

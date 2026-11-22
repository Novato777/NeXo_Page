import { useEffect, useState } from "react"
import { whatsappLink } from "../data/site"
import { WhatsAppIcon } from "./Icons"
import { useActiveSection } from "../lib/scroll"

// Botón flotante de contacto en celular: una píldora compacta abajo a la
// derecha (no tapa el contenido como una barra completa). Aparece después
// del Hero y se oculta en contacto. Tampoco tapa controles: si un elemento
// marcado con data-fab-avoid (botones, flechas del carrusel, formularios)
// pasa por la franja inferior de la pantalla, el botón se aparta.
// Desde tablet no hace falta: la barra superior ya muestra "Cotizar proyecto".
export default function MobileCTA() {
  const active = useActiveSection()
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const els = [...document.querySelectorAll("[data-fab-avoid]")]
    if (!els.length) return
    const near = new Set()
    // Solo cuenta el 22 % inferior de la pantalla, donde vive el botón
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target)))
        setBlocked(near.size > 0)
      },
      { rootMargin: "-78% 0px 0px 0px" }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const show = active !== "inicio" && active !== "contacto" && !blocked

  return (
    <div
      inert={!show}
      className={`fixed right-5 z-40 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{ bottom: "max(16px, env(safe-area-inset-bottom))" }}
    >
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="btn btn-primary min-h-[52px] gap-2 px-5 text-[0.95rem] shadow-[0_14px_34px_-10px_rgba(37,99,235,0.95),0_0_0_1px_rgba(255,255,255,0.1)]"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        Cotizar<span className="sr-only"> por WhatsApp</span>
      </a>
    </div>
  )
}

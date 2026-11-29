import EmailText from "./EmailText"
import { Wordmark } from "./Navbar"
import { site, whatsappLink } from "../data/site"
import { services } from "../data/services"
import { ArrowUpIcon } from "./Icons"
import { SiInstagram, SiFacebook, SiTiktok, SiGithub } from "react-icons/si"

const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#portafolio" },
  { label: "Servicio técnico", href: "#servicio-tecnico" },
  { label: "Proceso", href: "#proceso" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
]

// Tecnologías que usamos / hemos usado
const tech = ["React", "Vite", "Tailwind CSS", "JavaScript", "Node.js", "Express", "PostgreSQL", "MongoDB", "Socket.IO", "Vercel", "Render", "Cloudinary", "Git", "Three.js", "GSAP", "Leaflet"]

const SOCIAL = [
  { key: "instagram", label: "Instagram", Icon: SiInstagram },
  { key: "facebook", label: "Facebook", Icon: SiFacebook },
  { key: "tiktok", label: "TikTok", Icon: SiTiktok },
  { key: "github", label: "GitHub", Icon: SiGithub },
]

function LinkedInIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  const social = [
    ...SOCIAL.filter((s) => site.social?.[s.key]).map((s) => ({ ...s, href: site.social[s.key] })),
    ...(site.social?.linkedin ? [{ key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon, href: site.social.linkedin }] : []),
  ]
  const heading = "t-mono mb-4 text-ash"
  const item = "inline-flex min-h-9 items-center text-chalk/90 transition-colors hover:text-signal"

  return (
    <footer className="bg-coal text-chalk">
      {/* Tecnologías */}
      <div className="overflow-hidden border-y border-rule py-5" aria-label="Tecnologías que usamos">
        <ul className="marquee t-mono text-ash">
          {[...tech, ...tech].map((t, i) => (
            <li key={i} aria-hidden={i >= tech.length ? "true" : undefined} className="flex shrink-0 items-center gap-8 pr-8">
              {t}
              <span aria-hidden="true" className="h-1 w-1 bg-signal" />
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <a href="#inicio" aria-label="NeXo, ir al inicio" className="text-[2.4rem]">
            <Wordmark />
          </a>
          <p className="mt-5 max-w-[34ch] text-ash">{site.slogan} Software, páginas web y servicio técnico desde {site.location}.</p>
          {social.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {social.map(({ key, label, Icon, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-rule transition-colors hover:border-signal hover:text-signal"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Secciones" className="lg:col-span-2 lg:col-start-6">
          <p className={heading}>Navegación</p>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className={item}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <p className={heading}>Servicios</p>
          <ul>
            {services.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={item}>
                  {s.short}
                </a>
              </li>
            ))}
            <li>
              <a href="#servicio-tecnico" className={item}>
                Servicio técnico
              </a>
            </li>
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-3">
          <p className={heading}>Contacto</p>
          <ul className="grid gap-1">
            <li>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className={item}>
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`${item} [overflow-wrap:anywhere]`}>
                <span>
                  <EmailText />
                </span>
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={item}>
                {site.location}
              </a>
            </li>
            <li className="pt-1 text-ash">{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="wrap flex flex-col gap-4 py-6 text-[0.88rem] text-ash sm:flex-row sm:items-center sm:justify-between" style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}>
          <p>
            © {year} NeXo · Hecho en {site.location} por {site.developer}
          </p>
          <a href="#inicio" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-signal">
            Volver arriba
            <ArrowUpIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}

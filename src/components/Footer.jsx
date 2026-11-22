import NexoMark from "./NexoMark"
import EmailText from "./EmailText"
import { Wordmark } from "./Navbar"
import { site, whatsappLink } from "../data/site"
import { services } from "../data/services"
import { WhatsAppIcon, MailIcon, MapPinIcon, ClockIcon, ArrowUpIcon } from "./Icons"
import {
  SiReact,
  SiVite,
  SiTailwindcss,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiVercel,
  SiRender,
  SiCloudinary,
  SiGit,
  SiThreedotjs,
  SiGreensock,
  SiHtml5,
  SiCss,
  SiInstagram,
  SiFacebook,
  SiTiktok,
  SiGithub,
} from "react-icons/si"

const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Servicio técnico", href: "#servicio-tecnico" },
  { label: "Proceso", href: "#proceso" },
  { label: "Proyectos", href: "#portafolio" },
  { label: "Contacto", href: "#contacto" },
]

// Tecnologías que usamos / hemos usado
const tech = [
  { Icon: SiReact, name: "React" },
  { Icon: SiVite, name: "Vite" },
  { Icon: SiTailwindcss, name: "Tailwind CSS" },
  { Icon: SiJavascript, name: "JavaScript" },
  { Icon: SiNodedotjs, name: "Node.js" },
  { Icon: SiExpress, name: "Express" },
  { Icon: SiPostgresql, name: "PostgreSQL" },
  { Icon: SiMongodb, name: "MongoDB" },
  { Icon: SiVercel, name: "Vercel" },
  { Icon: SiRender, name: "Render" },
  { Icon: SiCloudinary, name: "Cloudinary" },
  { Icon: SiGit, name: "Git" },
  { Icon: SiThreedotjs, name: "Three.js" },
  { Icon: SiGreensock, name: "GSAP" },
  { Icon: SiHtml5, name: "HTML5" },
  { Icon: SiCss, name: "CSS3" },
]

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
  const heading = "text-[0.95rem] font-semibold text-snow"
  // 44 px de alto en pantallas táctiles; más compacto en escritorio
  const link = "inline-flex min-h-11 items-center text-[0.95rem] text-haze transition-colors hover:text-signal lg:min-h-9"

  return (
    <footer className="relative overflow-hidden bg-void text-snow">
      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-signal/40 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-64 w-[70%] -translate-x-1/2 rounded-full bg-electric/10 blur-[100px]" />

      <div className="wrap relative pb-10 pt-14 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Marca (centrada en celular y tablet) */}
          <div className="head-center lg:col-span-4">
            <a href="#inicio" className="inline-flex items-center gap-3 rounded-full">
              <NexoMark className="h-10 w-auto" />
              <Wordmark className="text-[2rem] text-snow" />
              <span className="sr-only">, volver al inicio</span>
            </a>
            <p className="mt-5 max-w-[34ch] text-[1rem] leading-relaxed text-haze">
              {site.slogan} Desarrollo de software y web para negocios que quieren crecer.
            </p>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-ghost mt-7 min-h-12">
              <WhatsAppIcon className="h-5 w-5 text-signal" />
              Escríbenos por WhatsApp
            </a>
          </div>

          {/* Columnas: Navegación y Servicios lado a lado desde el celular */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[1fr_1.1fr_1.3fr] lg:col-span-8">
            <nav aria-label="Navegación del pie de página">
              <h2 className={heading}>Navegación</h2>
              <ul className="mt-3 grid gap-0.5 lg:mt-4 lg:gap-1">
                {nav.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={link}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className={heading}>Servicios</h2>
              <ul className="mt-3 grid gap-0.5 lg:mt-4 lg:gap-1">
                {services.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className={link}>
                      {s.short}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#servicio-tecnico" className={link}>
                    Servicio técnico: Computadores
                  </a>
                </li>
                <li>
                  <a href="#servicio-tecnico" className={link}>
                    Servicio técnico: Impresoras
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className={heading}>Contacto</h2>
              <ul className="mt-3 grid grid-cols-1 gap-0.5 lg:mt-4 lg:gap-2">
                <li>
                  <a href={whatsappLink} target="_blank" rel="noreferrer" className={`${link} gap-2.5`}>
                    <WhatsAppIcon className="h-[18px] w-[18px] text-signal" />
                    {site.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className={`${link} min-w-0 max-w-full gap-2.5`}>
                    <MailIcon className="h-[18px] w-[18px] shrink-0 text-signal" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      <EmailText />
                    </span>
                  </a>
                </li>
                <li>
                  <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={`${link} gap-2.5`}>
                    <MapPinIcon className="h-[18px] w-[18px] text-signal" />
                    {site.location}
                  </a>
                </li>
                <li className="flex items-start gap-2.5 py-2 text-[0.95rem] text-haze lg:py-0 lg:pt-1">
                  <ClockIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-signal" />
                  {site.hours}
                </li>
              </ul>

              {social.length > 0 && (
                <>
                  <h2 className={`${heading} mt-8`}>Redes</h2>
                  <ul className="mt-3 flex gap-2">
                    {social.map(({ key, label, Icon, href }) => (
                      <li key={key}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={label}
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-haze transition-colors hover:border-signal/50 hover:text-signal"
                        >
                          <Icon className="h-[18px] w-[18px]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Tecnologías */}
        <div className="mt-12 border-t border-white/[0.07] pt-10 lg:mt-16">
          <h2 className="text-center text-[0.95rem] font-semibold text-snow lg:text-left">Tecnologías que usamos</h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
            {tech.map(({ Icon, name }) => (
              <li
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-[0.85rem] text-haze transition-colors hover:border-white/20 hover:text-snow"
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 flex flex-col items-center gap-3 border-t border-white/[0.07] pt-6 text-center text-[0.92rem] text-dim lg:flex-row lg:justify-between lg:gap-4 lg:text-left">
          <p>© {year} NeXo. Todos los derechos reservados.</p>
          <p>
            Diseñado y desarrollado por <span className="font-medium text-snow">{site.developer}</span>
          </p>
          <a href="#inicio" className="mt-1 inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 px-4 text-haze transition-colors hover:border-signal/50 hover:text-snow lg:mt-0">
            <ArrowUpIcon className="h-4 w-4" />
            Volver arriba
          </a>
        </div>
      </div>

      {/* Firma gigante */}
      <div aria-hidden="true" className="pointer-events-none relative -mb-[4vw] select-none overflow-hidden">
        <p className="footer-sign text-center text-[27vw] font-[800] leading-[0.78] tracking-[-0.06em] [font-stretch:125%]">NeXo</p>
      </div>
    </footer>
  )
}

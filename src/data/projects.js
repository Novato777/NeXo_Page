// Portafolio de NeXo.
// Para agregar un proyecto nuevo: copia un objeto y cambia los datos.
//
// Campos:
//  - link:   a dónde redirige al hacer clic (puede ser externo). Vacío = sin enlace.
//  - domain: texto que se muestra en la barra del "navegador"
//  - image:  vista previa del proyecto. Opciones:
//      1) Screenshot automático en vivo -> screenshotUrl(url)
//      2) Imagen propia (recomendado): guarda una captura en public/img/ y
//         pon image: "/img/mi-proyecto.png"

// Genera un screenshot en vivo de cualquier URL (servicio gratuito Microlink).
const screenshotUrl = (url) =>
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`

export const projects = [
  {
    id: "barbercontrol",
    title: "BarberControl",
    category: "Sistema de gestión",
    description:
      "Sistema completo para barberías: agenda, cortes, clientes y reportes.",
    tags: ["React", "Node.js", "SaaS"],
    link: "https://barber-control.vercel.app",
    domain: "barber-control.vercel.app",
    image: screenshotUrl("https://barber-control.vercel.app"),
    accent: "from-nexo-blue to-nexo-cyan",
  },
  {
    id: "el-buen-corte",
    title: "El Buen Corte",
    category: "Software de gestión",
    description:
      "Software para carnicerías: reportes y caja, pedidos, inventario, nómina y cálculo del aprovechamiento de cada res.",
    tags: ["React", "SaaS", "Software"],
    link: "https://el-buen-corte-8ehy.vercel.app/",
    domain: "el-buen-corte-8ehy.vercel.app",
    image: screenshotUrl("https://el-buen-corte-8ehy.vercel.app/"),
    accent: "from-red-700 to-amber-500",
  },
  {
    id: "systempro",
    title: "SystemPro",
    category: "Software de gestión",
    description:
      "Software desarrollado 100% a medida para unificar la gestión de múltiples negocios familiares en un solo lugar (hotel, restaurante y ventas). Diseñamos soluciones personalizadas según las necesidades de cada cliente.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    link: "https://sistema-mam.vercel.app/",
    domain: "sistema-mam.vercel.app",
    image: screenshotUrl("https://sistema-mam.vercel.app/"),
    accent: "from-purple-600 to-indigo-600",
  },
  {
    id: "nexo-radar",
    title: "Sistema NeXo Radar",
    category: "Sistema de Gestión en Tiempo Real / Monitoreo de Seguridad",
    description:
      "Plataforma integral diseñada para el monitoreo y atención de alertas de seguridad en tiempo real. Permite a los comercios o nodos enviar señales de emergencia que son visualizadas de forma instantánea en un mapa interactivo por el equipo de colaboradores. Cuenta con actualización en vivo mediante WebSockets, geolocalización, control de estados (nueva, en revisión, resuelta), paneles de métricas (dashboards) e integración directa con WhatsApp para notificar el cierre exitoso de cada requerimiento.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Socket.IO", "Leaflet", "CSS Nativo"],
    link: "https://nexo-radar.vercel.app/",
    domain: "nexo-radar.vercel.app",
    image: screenshotUrl("https://nexo-radar.vercel.app/"),
    accent: "from-slate-700 to-emerald-500",
  },
  {
    id: "tu-negocio",
    title: "Tu negocio aquí",
    category: "Tu próximo proyecto",
    description:
      "¿Tienes un negocio? Aquí podría estar tu página o tu sistema a medida.",
    tags: ["Disponible"],
    link: "",
    domain: "tunegocio.com",
    image: "",
    accent: "from-nexo-cyan to-nexo-blue",
  },
]

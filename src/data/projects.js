// Portafolio de NeXo.
// Para agregar un proyecto nuevo: copia un objeto y cambia los datos.
//
// Campos:
//  - link:       a dónde redirige "Ver sistema en vivo". Vacío = sin enlace.
//  - domain:     texto que se muestra en la barra del "navegador"
//  - problem:    el reto que resuelve el sistema (1 frase)
//  - description: lo que construimos
//  - highlights: 3 funciones clave (salen de la landing real de cada sistema)
//  - images:     capturas reales del sistema
//      desktop: 1440×900 (16:10)  ·  mobile: 780×1688 (vista de celular)
//      Guárdalas en public/img/projects/. Si aún no tienes capturas, puedes usar
//      screenshotUrl(url) como vista previa temporal (servicio Microlink).
//  - glow:       color de acento del proyecto (se usa en el showcase)

// Genera un screenshot en vivo de cualquier URL (servicio gratuito Microlink).
export const screenshotUrl = (url) =>
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`

export const projects = [
  {
    id: "barbercontrol",
    title: "BarberControl",
    category: "Sistema de gestión",
    sector: "Barberías",
    problem:
      "Agendar citas por chat, calcular comisiones a mano y quedarse sin productos sin darse cuenta.",
    description:
      "Sistema completo para barberías: agenda, cortes, clientes y reportes.",
    highlights: [
      "Agenda en línea 24/7",
      "Recordatorios automáticos por WhatsApp",
      "Inventario con alertas de stock bajo",
    ],
    tags: ["React", "Node.js", "SaaS"],
    link: "https://barber-control.vercel.app",
    domain: "barber-control.vercel.app",
    images: {
      desktop: "/img/projects/barbercontrol-desktop.webp",
      mobile: "/img/projects/barbercontrol-mobile.webp",
    },
    glow: "#f5a524",
    accent: "from-amber-500 to-orange-600",
  },
  {
    id: "el-buen-corte",
    title: "El Buen Corte",
    category: "Software de gestión",
    sector: "Carnicerías",
    problem:
      "La caja, los pedidos y el inventario de carne repartidos entre cuadernos, calculadora y archivos de Excel.",
    description:
      "Software para carnicerías: reportes y caja, pedidos, inventario, nómina y cálculo del aprovechamiento de cada res.",
    highlights: [
      "Cierre de caja automático",
      "Pedidos e inventario en tiempo real",
      "Cálculo del aprovechamiento de cada res con IA",
    ],
    tags: ["React", "SaaS", "Software"],
    link: "https://el-buen-corte-8ehy.vercel.app/",
    domain: "el-buen-corte-8ehy.vercel.app",
    images: {
      desktop: "/img/projects/el-buen-corte-desktop.webp",
      mobile: "/img/projects/el-buen-corte-mobile.webp",
    },
    glow: "#ef4b33",
    accent: "from-red-700 to-amber-500",
  },
  {
    id: "hoventra",
    title: "Hoventra",
    category: "Software de gestión hotelera",
    sector: "Hoteles",
    problem:
      "Operar un hotel exige coordinar recepción, reservas, restaurante, limpieza y contabilidad al mismo tiempo.",
    description:
      "Todo tu hotel. Una sola plataforma. Software para la gestión integral de hoteles, desarrollado a medida para centralizar la operación de tu negocio en un solo lugar.",
    highlights: [
      "Recepción, reservas y folios",
      "Restaurante, room service y POS",
      "Caja por turno, contabilidad y reportes",
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    link: "https://hoventra.vercel.app/",
    domain: "hoventra.vercel.app",
    images: {
      desktop: "/img/projects/hoventra-desktop.webp?v=2",
      mobile: "/img/projects/hoventra-mobile.webp?v=2",
    },
    glow: "#1d5bd6",
    accent: "from-purple-600 to-indigo-600",
  },
  {
    id: "nexo-radar",
    title: "Sistema NeXo Radar",
    category: "Sistema de Gestión en Tiempo Real / Monitoreo de Seguridad",
    sector: "Seguridad",
    problem:
      "Cuando hay una emergencia en un punto de venta, la alerta tiene que llegar al instante y con la ubicación exacta.",
    description:
      "Plataforma de monitoreo de alertas de seguridad en tiempo real. Permite enviar señales de emergencia que se visualizan al instante en un mapa, con geolocalización y notificaciones vía WhatsApp.",
    highlights: [
      "Alertas con código QR, sin instalar apps",
      "Ubicación en el mapa en tiempo real",
      "Notificaciones por WhatsApp",
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Socket.IO", "Leaflet", "CSS Nativo"],
    link: "https://nexo-radar.vercel.app/",
    domain: "nexo-radar.vercel.app",
    images: {
      desktop: "/img/projects/nexo-radar-desktop.webp",
      mobile: "/img/projects/nexo-radar-mobile.webp",
    },
    glow: "#22d3ee",
    accent: "from-slate-700 to-emerald-500",
  },
  {
    id: "mi-fabrica",
    title: "Mi Fábrica",
    category: "Sistema de ventas, pedidos e inventario",
    sector: "Fábricas",
    problem:
      "Pedidos que llegan sueltos por WhatsApp, inventario de insumos a ojo y sin saber con claridad si el negocio está ganando.",
    description:
      "Tu fábrica y tu tienda, en un solo lugar. Un sistema para fábricas de carne de hamburguesa: recibe pedidos en línea y lleva el control de ventas, inventario, clientes y dinero desde el celular.",
    highlights: [
      "Tienda en línea con pedidos por WhatsApp",
      "Pedidos, caja e inventario con alertas de insumos",
      "Ganancias, deudas y pronóstico de ventas",
    ],
    tags: ["React", "Tailwind CSS", "Node.js", "PWA"],
    link: "https://yuri-system-theta.vercel.app/",
    domain: "yuri-system-theta.vercel.app",
    images: {
      desktop: "/img/projects/mi-fabrica-desktop.webp?v=2",
      mobile: "/img/projects/mi-fabrica-mobile.webp?v=2",
    },
    glow: "#2563eb",
    accent: "from-blue-600 to-slate-900",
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
    images: null,
    glow: "#3b82f6",
    accent: "from-nexo-cyan to-nexo-blue",
  },
]

// Proyectos reales (con enlace), para el Hero y los servicios.
export const liveProjects = projects.filter((p) => p.link)

// Datos de contacto / marca NeXo (centralizados para editar en un solo lugar).
export const site = {
  name: "NeXo",
  slogan: "Impulsamos tu negocio al siguiente nivel.",
  whatsappNumber: "573222067870", // +57 322 206 7870 (formato internacional sin signos)
  whatsappDisplay: "322 206 7870",
  email: "cardozobrayan334@gmail.com",
  location: "La Dorada, Caldas",
  mapsUrl: "https://maps.google.com/?q=La+Dorada+Caldas",
  //   = espacio que no se parte: "7:00 p. m." nunca queda dividido en dos líneas
  hours: "Lunes a sábado, 8:00 a. m. – 7:00 p. m.",
  developer: "Brayan Cardozo",
  // Redes sociales: pega la URL completa y aparecerán solas en el footer.
  // Las vacías no se muestran.
  social: {
    instagram: "",
    facebook: "",
    tiktok: "",
    linkedin: "",
    github: "",
  },
}

// Mensaje pre-cargado al abrir WhatsApp
export const whatsappLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  "Hola NeXo, vi su página web y me interesa una cotización."
)}`

// Helper para generar enlaces a WhatsApp con mensajes personalizados
export const getWhatsAppLink = (message) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`

// Enlaces de WhatsApp para Servicio Técnico
export const pcServiceWhatsAppLink = getWhatsAppLink(
  "Hola NeXo 👋, necesito servicio técnico para mi computador. Quisiera solicitar un diagnóstico."
)
export const printerServiceWhatsAppLink = getWhatsAppLink(
  "Hola NeXo 👋, necesito servicio técnico para mi impresora. Quisiera solicitar un diagnóstico."
)
export const techHelpWhatsAppLink = getWhatsAppLink(
  "Hola NeXo 👋, mi equipo está presentando problemas y quisiera orientación técnica para saber qué solución requiere."
)

// Opciones del formulario de contacto
export const serviceOptions = [
  "Sistema a medida",
  "Página web",
  "Automatización",
  "Integraciones",
  "Diseño UI/UX",
  "Soporte y mantenimiento",
  "Servicio técnico: Computador",
  "Servicio técnico: Impresora",
  "Otro / No estoy seguro",
]

// Horario de atención (hora de Colombia). Lo usa el indicador "Abierto ahora".
// day: 0 = domingo … 6 = sábado
export const openingHours = { days: [1, 2, 3, 4, 5, 6], open: 8, close: 19, timeZone: "America/Bogota" }

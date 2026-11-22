// Catálogo del diagnóstico de servicio técnico.
// `solution` es una orientación basada en los servicios que ofrece NeXo;
// el técnico confirma el diagnóstico real por WhatsApp.

export const devices = {
  pc: {
    label: "Computador",
    noun: "computador",
    hint: "Laptops y PCs de mesa",
    types: ["Portátil", "De escritorio"],
    features: [
      "Diagnóstico de fallas y lentitud en el sistema.",
      "Mantenimiento preventivo, limpieza interna y pasta térmica.",
      "Formateo, reinstalación de sistema operativo y programas.",
      "Actualización de componentes: SSD de alta velocidad y RAM.",
      "Solución a problemas de recalentamiento y apagado.",
      "Respaldo y transferencia segura de información.",
    ],
    symptoms: [
      { id: "lento", label: "Está lento", solution: "Optimización y mejora a disco SSD o más RAM" },
      { id: "mantenimiento", label: "Necesita mantenimiento", solution: "Mantenimiento preventivo, limpieza interna y pasta térmica" },
      { id: "formateo", label: "Quiero formatearlo", solution: "Formateo y reinstalación del sistema y programas" },
      { id: "calor", label: "Se calienta o se apaga", solution: "Solución de recalentamiento y apagados" },
      { id: "virus", label: "Virus o pantalla azul", solution: "Diagnóstico de fallas del sistema" },
      { id: "software", label: "Instalar programas", solution: "Instalación y configuración de programas" },
      { id: "respaldo", label: "Respaldar mi información", solution: "Respaldo y transferencia segura de información" },
      { id: "otro", label: "Otro problema", solution: "Diagnóstico general del equipo" },
    ],
  },
  printer: {
    label: "Impresora",
    noun: "impresora",
    hint: "Inyección de tinta y láser",
    types: ["De tinta", "Láser"],
    features: [
      "Diagnóstico de errores y estado general del equipo.",
      "Instalación de controladores (drivers) y puesta en marcha.",
      "Configuración de conexión Wi-Fi y red local multi-usuario.",
      "Mantenimiento preventivo y limpieza de rodillos y cabezales.",
      "Corrección de atascos de papel y alertas de error.",
      "Solución a problemas de calidad de impresión (rayas o manchas).",
    ],
    symptoms: [
      { id: "wifi", label: "No conecta por Wi-Fi", solution: "Configuración de Wi-Fi y red local" },
      { id: "drivers", label: "Instalación de drivers", solution: "Instalación de controladores y puesta en marcha" },
      { id: "limpieza", label: "Mantenimiento y limpieza", solution: "Limpieza de rodillos y cabezales" },
      { id: "atasco", label: "Atasco de papel", solution: "Corrección de atascos y alertas de error" },
      { id: "manchas", label: "Manchas o rayas", solution: "Ajuste de la calidad de impresión" },
      { id: "reconocimiento", label: "El computador no la reconoce", solution: "Diagnóstico de errores y conexión" },
      { id: "otro", label: "Otro problema", solution: "Diagnóstico general del equipo" },
    ],
  },
}

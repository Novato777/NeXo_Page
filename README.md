# NeXo · Landing Page

Sitio web oficial de **NeXo** — desarrollo de **sistemas a medida, páginas web, automatizaciones e integraciones** para negocios, y **servicio técnico** de computadores e impresoras.

> 🚀 *Impulsamos tu negocio al siguiente nivel.*

<p align="center">
  <a href="https://ne-xo-page.vercel.app/">
    <img src="https://img.shields.io/badge/Ver%20en%20vivo-NeXo-22d3ee?style=for-the-badge&logo=vercel&logoColor=white" alt="Ver en vivo" />
  </a>
</p>

🔗 **Sitio en vivo:** [ne-xo-page.vercel.app](https://ne-xo-page.vercel.app/)

![Vista previa de NeXo](public/screenshot.png)

---

## ✨ Características

- 🔌 **Núcleo NeXo en el Hero:** la marca sobre un chip, conectada por trazos de circuito a los módulos de un negocio, con eventos de automatización en vivo (con botón de pausa)
- ↔️ **Servicios en recorrido horizontal** (escritorio): la sección queda fija y los 6 servicios avanzan de lado con el scroll; cada uno tiene su propia ilustración
- 🩺 **Diagnóstico de servicio técnico** paso a paso (equipo, síntomas, detalles) que arma el mensaje de WhatsApp
- 🧭 **Proceso** en línea de tiempo que se dibuja con el scroll
- 🗂️ **Showcase de proyectos reales** con capturas en laptop y celular, en tarjetas que se apilan
- 💬 **Formulario de contacto** con validación que abre WhatsApp con el mensaje listo
- 📱 Diseño **responsive** pensado para celular (carruseles táctiles, menú a pantalla completa, botón flotante de contacto)
- ♿ **Accesible:** navegación por teclado, foco visible, lectores de pantalla y soporte para movimiento reducido

---

## 🛠️ Tech stack

| Herramienta | Uso |
|-------------|-----|
| ⚛️ **React + Vite** | Framework y bundler |
| 🎨 **Tailwind CSS v4** | Estilos |
| ✨ **GSAP** (ScrollTrigger, SplitText) | Animaciones y recorrido horizontal |
| 🛟 **Lenis** | Smooth scroll |
| 🔣 **React Icons** | Iconografía de tecnologías |

---

## 📑 Secciones

`Hero` · `Servicios` · `Servicio técnico` · `Proceso` · `Proyectos` · `Contacto` · `Footer`

---

## 🚀 Cómo ejecutarlo

```bash
# Instalar dependencias
npm install

# Modo desarrollo (http://localhost:5173)
npm run dev

# Compilar para producción
npm run build

# Previsualizar el build
npm run preview
```

---

## 📂 Estructura

```
src/
├── components/
│   ├── services/        # Servicios (recorrido horizontal) e ilustraciones
│   ├── Navbar.jsx       # Barra superior y menú móvil
│   ├── Hero.jsx         # Hero + NexoCore.jsx (núcleo animado)
│   ├── TechDiagnostic.jsx
│   ├── Process.jsx
│   ├── Showcase.jsx     # Proyectos
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/                # ✏️ Contenido editable
│   ├── site.js          # Contacto, horario y redes sociales
│   ├── projects.js      # Proyectos del portafolio
│   ├── services.js      # Servicios
│   └── diagnostic.js    # Equipos y síntomas del diagnóstico
├── lib/scroll.js        # Navegación, anclas y recorrido horizontal
├── pages/Home.jsx       # Arma todas las secciones
└── index.css            # Paleta de marca, tipografía y estilos globales
```

> 💡 Para cambiar el teléfono, el correo o agregar redes sociales, edita `src/data/site.js`.
> Para agregar un proyecto, copia un objeto en `src/data/projects.js` y guarda sus capturas en `public/img/projects/`.

---

## 🎨 Marca

- **Colores:** negro profundo y azul noche, con luz azul eléctrico → cian; secciones claras en porcelana
- **Tipografía:** Archivo (titulares expandidos) y JetBrains Mono (lecturas del diagnóstico)

---

Hecho con 💙 por **Brayan Cardozo** · NeXo · La Dorada, Caldas

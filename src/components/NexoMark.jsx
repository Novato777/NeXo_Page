import { useId } from "react"

// Marca NeXo en SVG, trazada con la geometría de public/logo.png:
// rombo superior, dos corchetes "> <" que forman la X, un chevrón inferior
// y nodos en las puntas (como un circuito).
//
// Coordenadas centradas en (0, 0). Úsalo suelto (<NexoMark />) o dentro de
// otro SVG con <NexoMarkPaths /> (p. ej. en el núcleo del Hero).

export const MARK_VIEWBOX = "-134 -162 268 320"

const NODES = [
  [0, -144],
  [-116.5, -58],
  [116.5, -58],
  [-116.5, 134],
  [116.5, 134],
]

export function NexoMarkPaths({ stroke, strokeWidth = 7, pathClass = "", nodeClass = "" }) {
  return (
    <g fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path className={pathClass} pathLength="1" d="M0 -136 L56 -45 L0 15 L-56 -45 Z" />
      <path className={pathClass} pathLength="1" d="M-111 -52.2 L-22.5 40 L-110.8 128.3" />
      <path className={pathClass} pathLength="1" d="M111 -52.2 L22.5 40 L110.8 128.3" />
      <path className={pathClass} pathLength="1" d="M-71 144 L0 67 L71 144" />
      {NODES.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} className={nodeClass} cx={cx} cy={cy} r="8" strokeWidth={strokeWidth * 0.72} />
      ))}
    </g>
  )
}

export function MarkGradient({ id }) {
  return (
    <linearGradient id={id} x1="-125" y1="150" x2="125" y2="-150" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#2563eb" />
      <stop offset="0.55" stopColor="#38bdf8" />
      <stop offset="1" stopColor="#67e8f9" />
    </linearGradient>
  )
}

export default function NexoMark({ className = "h-8 w-auto", strokeWidth = 9, title }) {
  const gid = useId().replace(/:/g, "")
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : "true"}
    >
      <defs>
        <MarkGradient id={`mark-${gid}`} />
      </defs>
      <NexoMarkPaths stroke={`url(#mark-${gid})`} strokeWidth={strokeWidth} />
    </svg>
  )
}

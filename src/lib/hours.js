import { useEffect, useState } from "react"
import { openingHours } from "../data/site"

// Hora actual en Colombia y si estamos dentro del horario de atención.
function read() {
  const { timeZone, days, open, close } = openingHours
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date())
  const get = (t) => parts.find((p) => p.type === t)?.value
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"))
  const h = Number(get("hour"))
  const m = Number(get("minute"))
  const isOpen = days.includes(day) && h >= open && h < close
  const time = new Intl.DateTimeFormat("es-CO", { timeZone, hour: "numeric", minute: "2-digit", hour12: true })
    .format(new Date())
    .replace(/\s/g, " ")
  return { isOpen, time, h, m }
}

export function useBusinessStatus() {
  const [state, setState] = useState(read)
  useEffect(() => {
    const id = setInterval(() => setState(read()), 30_000)
    return () => clearInterval(id)
  }, [])
  return state
}

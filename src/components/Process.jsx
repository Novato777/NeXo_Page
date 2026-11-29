import { ChatIcon, PenIcon, CodeIcon, LifebuoyIcon } from "./Icons"

const PHASES = [
  {
    title: "Entendemos tu negocio",
    text: "Hablamos de tus objetivos, de cómo trabaja tu equipo y de qué te quita tiempo. Definimos juntos el alcance.",
    gets: "Alcance claro y propuesta",
    Icon: ChatIcon,
  },
  {
    title: "Diseñamos la solución",
    text: "Prototipamos la estructura y las pantallas antes de escribir código, para que veas cómo va a quedar.",
    gets: "Pantallas para revisar y aprobar",
    Icon: PenIcon,
  },
  {
    title: "Construimos",
    text: "Programamos con tecnologías modernas, con avances visibles y comunicación constante por WhatsApp.",
    gets: "Avances que puedes probar",
    Icon: CodeIcon,
  },
  {
    title: "Lanzamos y acompañamos",
    text: "Publicamos, capacitamos a tu equipo y seguimos contigo con mejoras, copias de seguridad y soporte.",
    gets: "Sistema en línea y equipo capacitado",
    Icon: LifebuoyIcon,
  },
]

const pad = (n) => String(n).padStart(2, "0")

export default function Process() {
  return (
    <section id="proceso" aria-labelledby="proceso-title" className="py-16 sm:py-28 lg:py-36">
      <div className="wrap">
        <p className="rubric text-mute" data-reveal>
          § 04 · Proceso
        </p>
        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="proceso-title" className="t-h2 max-w-[14ch] lg:col-span-7" data-reveal>
            Un proceso claro, de principio a fin
          </h2>
          <p className="t-lead max-w-[46ch] text-mute lg:col-span-5" data-reveal style={{ "--d": 1 }}>
            Sin sorpresas ni tecnicismos. En cada etapa sabes qué estamos haciendo y qué vas a recibir.
          </p>
        </div>

        <ol className="mt-10 grid border-t border-ink sm:mt-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {PHASES.map((p, i) => {
            const Icon = p.Icon
            return (
              <li
                key={p.title}
                className={`flex flex-col border-b border-line py-7 sm:px-6 sm:py-8 lg:border-b-0 lg:border-r lg:px-7 lg:py-10 lg:last:border-r-0 ${
                  i % 2 === 0 ? "sm:pl-0 sm:border-r lg:pl-7" : ""
                } ${i === 0 ? "lg:!pl-0" : ""} ${i === PHASES.length - 1 ? "lg:pr-0" : ""}`}
                data-reveal
                style={{ "--d": i }}
              >
                <div className="flex items-start gap-5 sm:block">
                  <div className="flex shrink-0 items-start justify-between sm:w-full">
                    <span className="t-display text-[3rem] text-ink/90 sm:text-[4.5rem] lg:text-[5.5rem]">{pad(i + 1)}</span>
                    <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-line-strong sm:flex">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="min-w-0 sm:flex sm:flex-1 sm:flex-col">
                    <h3 className="t-h3 text-[1.45rem] sm:mt-8 sm:text-[1.6rem]">{p.title}</h3>
                    <p className="mt-2 text-[1rem] leading-relaxed text-mute sm:mt-3">{p.text}</p>
                    <p className="mt-4 sm:mt-auto sm:pt-8">
                      <span className="t-mono block text-signal-deep">Recibes</span>
                      <span className="mt-1 block font-medium">{p.gets}</span>
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

import { faq } from "../data/faq"
import { whatsappLink } from "../data/site"

export default function Faq() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-title" className="border-t border-line bg-paper-2 py-16 sm:py-28 lg:py-36">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="rubric text-mute" data-reveal>
              § 05 · Preguntas
            </p>
            <h2 id="preguntas-title" className="t-h2 mt-8 max-w-[10ch] sm:mt-10" data-reveal>
              Lo que todos preguntan
            </h2>
            <p className="t-lead mt-6 max-w-[36ch] text-mute" data-reveal style={{ "--d": 1 }}>
              ¿Tienes otra duda?{" "}
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="link text-ink">
                Pregúntanos por WhatsApp
              </a>
              .
            </p>
          </div>
        </div>

        <div className="border-t border-ink lg:col-span-8">
          {faq.map((f, i) => (
            <details key={f.q} className="group border-b border-line-strong" data-reveal open={i === 0}>
              <summary className="flex items-start gap-4 py-5 sm:gap-8 sm:py-7">
                <span className="t-mono hidden pt-2 text-mute sm:block">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h3 flex-1 text-[clamp(1.25rem,1.1rem+0.6vw,1.65rem)]">{f.q}</span>
                <span
                  aria-hidden="true"
                  className="faq-icon mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-[1.2rem] leading-none transition-colors group-open:border-ink group-open:bg-ink group-open:text-paper"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 pr-2 text-[1rem] leading-relaxed text-ink-2 sm:pb-8 sm:pl-[calc(2rem+2ch)] sm:pr-10 sm:text-[1.02rem]">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

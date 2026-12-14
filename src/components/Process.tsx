import { Reveal } from './Reveal'
import { processSteps } from '../data/process'

export function Process() {
  return (
    <section id="process" className="relative bg-ink px-6 py-28 md:py-36">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-violet-soft">
            Process
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-14 text-3xl font-semibold text-white md:text-5xl">How It Works</h2>
        </Reveal>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, i) => (
            <Reveal key={step.title} delay={0.1 + i * 0.07} className="h-full">
              <li className="h-full rounded-2xl border border-white/8 bg-charcoal-soft p-6">
                <span className="mb-4 block text-xs font-semibold text-violet-soft">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mb-2 text-base font-semibold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-mist">{step.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

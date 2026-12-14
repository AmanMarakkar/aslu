import { Reveal } from './Reveal'
import { services } from '../data/services'

export function Services() {
  return (
    <section id="services" className="relative bg-ink px-6 py-28 md:py-36">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-violet-soft">
            Services
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-14 text-3xl font-semibold text-white md:text-5xl">What I Do</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((group, i) => (
            <Reveal key={group.title} delay={0.1 + i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-white/8 bg-charcoal-soft p-8">
                <h3 className="mb-3 text-xl font-semibold text-white">{group.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-mist">{group.description}</p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/10 bg-ink px-3.5 py-1.5 text-xs text-mist-dim"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

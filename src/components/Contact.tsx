import { Reveal } from './Reveal'
import { site } from '../config/site'

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.33 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.2a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 1 1 6.96 3.85Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.53.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.17 1.73 2.64 4.2 3.7.59.25 1.05.4 1.41.52.59.19 1.13.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.16-.48-.28Z" />
    </svg>
  )
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

interface ContactMethod {
  label: string
  value: string
  href: string
  external: boolean
  icon: typeof WhatsAppIcon
}

const methods: ContactMethod[] = [
  {
    label: 'WhatsApp',
    value: site.whatsapp[0].display,
    href: site.whatsapp[0].url,
    external: true,
    icon: WhatsAppIcon,
  },
  {
    label: 'WhatsApp',
    value: site.whatsapp[1].display,
    href: site.whatsapp[1].url,
    external: true,
    icon: WhatsAppIcon,
  },
  {
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    external: false,
    icon: MailIcon,
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative bg-ink px-6 py-28 md:py-36">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-violet-soft">
            Contact
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-6 text-3xl font-semibold text-white md:text-5xl">{site.contactLead}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-12 text-lg leading-relaxed text-mist">{site.contactBody}</p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {methods.map((method, i) => (
            <Reveal key={`${method.label}-${method.value}`} delay={0.15 + i * 0.05} className="h-full">
              <a
                href={method.href}
                {...(method.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                className="flex h-full flex-col items-center gap-3 rounded-2xl border border-white/8 bg-charcoal-soft p-6 transition-colors hover:border-violet-soft/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-soft"
              >
                <method.icon className="h-6 w-6 text-violet-soft" />
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-mist-dim">
                  {method.label}
                </span>
                <span className="text-sm font-medium text-white">{method.value}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <footer className="mx-auto mt-28 max-w-6xl border-t border-white/5 pt-8 text-center text-xs text-mist-dim">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </footer>
    </section>
  )
}

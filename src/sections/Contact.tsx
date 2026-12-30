import {
  ADDRESS,
  HOURS,
  IG_HANDLE,
  IG_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  WA_AGENDAR,
} from '../data/site';
import { Reveal } from '../components/Reveal';
import { SplitWords } from '../components/SplitWords';
import { Button } from '../components/Button';
import { Instagram, MapPin, Phone, WhatsApp } from '../components/icons';

const INFO = [
  {
    num: '01',
    title: 'Endereço',
    lines: [ADDRESS.street, ADDRESS.city, ADDRESS.cep],
    link: { label: 'Como chegar', href: MAPS_URL, external: true },
  },
  {
    num: '02',
    title: 'Contato',
    lines: [PHONE_DISPLAY, 'WhatsApp · resposta direta da clínica'],
    link: { label: IG_HANDLE, href: IG_URL, external: true },
  },
  {
    num: '03',
    title: 'Atendimento',
    lines: HOURS.map((hour) => `${hour.days} — ${hour.time}`),
    link: null,
  },
];

export default function Contact() {
  return (
    <section
      id="contato"
      className="tone-ivory border-t border-gold-ink/15"
      aria-label="Contato e agendamento"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <Reveal variant="sm">
              <span className="eyebrow">Contato</span>
            </Reveal>
            <Reveal delay={60}>
              <SplitWords
                text="Seu próximo passo começa com uma conversa."
                accentFrom={6}
                className="headline mt-6 text-[2.5rem] text-ink sm:text-[3.2rem] xl:text-[3.5rem]"
              />
            </Reveal>
            <Reveal delay={200} variant="sm" className="mt-7">
              <p className="max-w-md text-base leading-[1.75] text-mute sm:text-lg">
                Entre em contato para conhecer as possibilidades de cuidado e agendar sua
                avaliação.
              </p>
            </Reveal>

            <Reveal delay={300} variant="sm" className="mt-10">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
                <Button href={WA_AGENDAR} variant="gold" size="lg" withArrow>
                  <WhatsApp className="h-4 w-4" />
                  Agendar pelo WhatsApp
                </Button>
                <a
                  href={`tel:+55${PHONE_DISPLAY.replace(/\D/g, '')}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-ink underline decoration-gold-ink/50 underline-offset-8 transition-colors hover:text-gold-ink"
                >
                  <Phone className="text-gold-ink" />
                  {PHONE_DISPLAY}
                </a>
              </div>
            </Reveal>

            <Reveal delay={400} variant="sm" className="mt-12">
              <p className="max-w-sm border-l border-gold-ink/40 pl-5 text-sm leading-relaxed text-mute">
                Atendimento por agendamento. A indicação de cada procedimento é feita na
                avaliação — sem compromisso.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <div className="border-t border-gold-ink/25 lg:mt-2">
              {INFO.map((block, i) => (
                <Reveal key={block.num} delay={i * 90} variant="sm">
                  <div className="grid grid-cols-[auto_1fr] gap-6 border-b border-gold-ink/20 py-8 md:grid-cols-[5rem_1fr] md:gap-10 md:py-10">
                    <span className="step-num text-[1.6rem] leading-none md:pt-1">
                      {block.num}
                    </span>
                    <div>
                      <h3 className="text-[0.64rem] font-semibold uppercase tracking-[0.28em] text-gold-ink">
                        {block.title}
                      </h3>
                      <div className="mt-3 space-y-1.5 text-base leading-relaxed text-ink/85 sm:text-lg">
                        {block.lines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                      {block.link && (
                        <a
                          href={block.link.href}
                          target={block.link.external ? '_blank' : undefined}
                          rel={block.link.external ? 'noopener noreferrer' : undefined}
                          className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-gold-ink transition-colors hover:text-ink"
                        >
                          {block.num === '01' && <MapPin className="h-4 w-4" />}
                          {block.link.label}
                          {block.num === '02' && <Instagram className="h-4 w-4" />}
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

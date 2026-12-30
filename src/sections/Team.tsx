import { TEAM, TEAM_NOTE } from '../data/site';
import { Reveal } from '../components/Reveal';
import { SplitWords } from '../components/SplitWords';
import { Button } from '../components/Button';
import { ImageFrame } from '../components/ImageFrame';
import { ArrowUpRight } from '../components/icons';

export default function Team() {
  return (
    <section
      id="corpo"
      className="tone-ivory border-t border-gold-ink/15"
      aria-label="Procedimentos corporais"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal variant="sm">
              <span className="eyebrow">Corpo</span>
            </Reveal>
            <Reveal delay={60}>
              <SplitWords
                text="Procedimentos corporais"
                accentFrom={1}
                className="headline mt-6 text-[2.5rem] text-ink sm:text-[3.2rem] xl:text-[3.8rem]"
              />
            </Reveal>
          </div>
          <Reveal delay={180} variant="sm" className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-mute lg:ml-auto">
              Cuidados para contorno, textura da pele e microvasos.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-12 md:mt-20 md:grid-cols-3 md:gap-x-8 xl:gap-x-12">
          {TEAM.map((member, i) => (
            <Reveal key={member.id} delay={i * 90} variant="sm">
              <article className="group flex h-full flex-col">
                <div className="mb-5 flex items-center justify-between">
                  <span className="step-num text-[1.2rem] leading-none" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px flex-1 bg-gold-ink/18" aria-hidden="true" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                </div>

                <ImageFrame
                  src={member.img}
                  alt={member.alt}
                  ratioClass="aspect-[4/5] w-full"
                  className="media-mat"
                  zoom
                />

                <h3 className="mt-7 font-display text-[1.6rem] font-semibold leading-[1.12] text-ink md:text-[1.7rem]">
                  {member.name}
                </h3>

                <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2">
                  {member.services.map((service) => (
                    <li
                      key={service}
                      className="border border-gold-ink/25 bg-ivory/35 px-3 py-1.5 text-[0.76rem] leading-none text-mute"
                    >
                      {service}
                    </li>
                  ))}
                </ul>

                <a
                  href={member.cta}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link mt-6 self-start"
                >
                  Saber mais
                  <span className="btn__arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} variant="sm" className="mt-14">
          <div className="flex flex-col gap-5 border-y border-gold-ink/25 py-6 sm:flex-row sm:items-center sm:justify-between sm:py-7">
            <p className="max-w-2xl text-sm leading-relaxed text-mute">{TEAM_NOTE}</p>
            <Button
              href={TEAM[0].cta}
              variant="outline"
              withArrow
              className="shrink-0 self-start sm:self-auto"
            >
              Falar no WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

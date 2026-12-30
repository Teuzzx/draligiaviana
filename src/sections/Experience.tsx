import { EXPERIENCE_STEPS, HIGHLIGHTS, WA_AGENDAR } from '../data/site';
import { Reveal } from '../components/Reveal';
import { SplitWords } from '../components/SplitWords';
import { Button } from '../components/Button';

/**
 * "Como funciona" + "Como conduzimos" em uma única seção.
 *   1. as 4 etapas da jornada  -> 2. os 4 princípios que sustentam o método
 */
export default function Experience() {
  return (
    <section
      id="como-funciona"
      className="tone-ivory border-t border-gold-ink/15"
      aria-label="Como funciona o atendimento"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal variant="sm">
              <span className="eyebrow">Como funciona</span>
            </Reveal>
            <Reveal delay={60}>
              <SplitWords
                text="Uma jornada conduzida com cuidado."
                accentFrom={4}
                className="headline mt-6 text-[2.5rem] text-ink sm:text-[3.2rem] xl:text-[3.8rem]"
              />
            </Reveal>
          </div>
          <Reveal delay={180} variant="sm">
            <p className="max-w-sm text-base leading-relaxed text-mute">
              Do primeiro contato ao acompanhamento, cada etapa é orientada por comunicação clara
              e critério técnico.
            </p>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-x-10">
          {EXPERIENCE_STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 90} variant="sm">
              <li className="experience-step h-full">
                <span className="step-num text-[1.7rem] leading-none" aria-hidden="true">
                  {step.num}
                </span>
                <h3 className="mt-5 font-display text-[1.4rem] font-semibold leading-[1.15] text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-mute">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        {/* Princípios que sustentam o método */}
        <div className="mt-16 border-t border-gold-ink/20 pt-14 md:mt-24 md:pt-16">
          <Reveal variant="sm">
            <h3 className="font-display text-[1.65rem] font-semibold leading-[1.12] text-ink sm:text-[2rem]">
              Como cuidamos de <span className="text-gold-ink">você</span>
            </h3>
          </Reveal>

          <ul className="mt-8 border-t border-gold-ink/20">
            {HIGHLIGHTS.map((item, i) => (
              <Reveal key={item.num} delay={i * 70} variant="sm">
                <li className="group grid grid-cols-[auto_1fr] gap-5 border-b border-gold-ink/20 py-7 md:grid-cols-[3.5rem_1fr_1.2fr] md:gap-8 md:py-9">
                  <span className="step-num text-[1.3rem] leading-none md:pt-1" aria-hidden="true">
                    {item.num}
                  </span>
                  <h4 className="font-display text-[1.4rem] font-semibold leading-[1.15] text-ink transition-transform duration-300 ease-out group-hover:translate-x-1.5 sm:text-[1.6rem]">
                    {item.title}
                  </h4>
                  <p className="col-span-2 max-w-sm text-sm leading-[1.75] text-mute md:col-span-1">
                    {item.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal
          delay={120}
          variant="sm"
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-gold-ink/20 pt-8"
        >
          <p className="max-w-lg text-sm leading-relaxed text-mute">
            Cada jornada é única. Os tratamentos são indicados somente após avaliação.
          </p>
          <Button href={WA_AGENDAR} variant="primary" withArrow>
            Começar pela avaliação
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

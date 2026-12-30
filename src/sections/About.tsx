import { DOCTOR, RETRATO, RETRATO_ALT, WA_AGENDAR } from '../data/site';
import { Reveal } from '../components/Reveal';
import { SplitWords } from '../components/SplitWords';
import { ImageFrame } from '../components/ImageFrame';
import { Button } from '../components/Button';

const ABOUT_POINTS = ['Harmonização facial', 'Cuidados com a pele', 'Procedimentos corporais'];

export default function About() {
  return (
    <section
      id="sobre"
      className="tone-ivory border-t border-gold-ink/15"
      aria-label="Sobre a profissional e a clínica"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:gap-20">
        <div className="order-1 lg:col-span-6">
          <Reveal variant="sm">
            <span className="eyebrow">A profissional</span>
          </Reveal>

          <Reveal delay={60}>
            <SplitWords
              text="Rejuvenescer sem perder quem você é."
              accentFrom={4}
              className="headline mt-6 text-[2.6rem] text-ink sm:text-[3.2rem] xl:text-[3.8rem]"
            />
          </Reveal>

          <Reveal delay={180} variant="sm" className="mt-8">
            <div className="max-w-[35rem] space-y-5 text-base leading-[1.8] text-mute sm:text-lg">
              <p>
                A {DOCTOR} é biomédica especialista em estética avançada. Seu objetivo é realçar a
                beleza que já existe em você e rejuvenescer com naturalidade.
              </p>
              <p>
                Trabalha com harmonização facial e outros procedimentos faciais e corporais,
                incluindo os voltados ao emagrecimento.
              </p>
            </div>
          </Reveal>

          <Reveal delay={280} variant="sm" className="mt-9">
            <ul className="space-y-3.5">
              {ABOUT_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-4 text-sm text-ink/85 sm:text-base">
                  <span className="h-px w-8 shrink-0 bg-gold-ink/70" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={360} variant="sm" className="mt-10">
            <p className="font-display text-[1.7rem] font-semibold leading-none text-ink">{DOCTOR}</p>
            <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-gold-ink">
              Biomédica esteta · Picos — PI
            </p>
          </Reveal>

          <Reveal delay={440} variant="sm" className="mt-10">
            <Button href={WA_AGENDAR} variant="outline" withArrow>
              Agendar avaliação
            </Button>
          </Reveal>
        </div>

        <div className="order-2 lg:col-span-6 lg:pl-6">
          <Reveal delay={100} variant="right" className="mx-auto w-full max-w-[460px] lg:mr-0 lg:ml-auto lg:max-w-[450px]">
            <div className="about-media">
              <ImageFrame
                src={RETRATO}
                alt={`${RETRATO_ALT} Retrato em recorte fechado.`}
                ratioClass="aspect-square w-full sm:aspect-[4/5]"
                className="portrait-crop relative"
              />
              <div className="about-badge hidden sm:block">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-gold-ink">
                  Picos — PI
                </p>
                <p className="mt-2 font-display text-[1.05rem] leading-none text-ink">
                  Atendimento por agendamento
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

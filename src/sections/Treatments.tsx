import { DOCTOR, TREATMENTS } from '../data/site';
import { Reveal } from '../components/Reveal';
import { SplitWords } from '../components/SplitWords';
import { ImageFrame } from '../components/ImageFrame';
import { ArrowUpRight } from '../components/icons';

export default function Treatments() {
  return (
    <section
      id="especialidades"
      className="border-t border-gold-ink/15"
      aria-label="Procedimentos faciais"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal variant="sm">
              <span className="eyebrow">Procedimentos faciais</span>
            </Reveal>
            <Reveal delay={60}>
              <SplitWords
                text="Rosto e pele, cuidados de perto."
                accentFrom={3}
                className="headline mt-6 text-[2.5rem] text-ink sm:text-[3.2rem] xl:text-[3.8rem]"
              />
            </Reveal>
          </div>
          <Reveal delay={180} variant="sm" className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-mute lg:ml-auto">
              Alguns dos procedimentos realizados pela {DOCTOR}. Tudo começa pela avaliação.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-gold-ink/25 md:mt-20">
          <div className="grid gap-x-10 lg:grid-cols-2 xl:gap-x-14">
            {TREATMENTS.map((treatment, i) => (
              <Reveal key={treatment.id} delay={i * 60} variant="sm">
                <article className="group flex h-full flex-col border-b border-gold-ink/20 py-8 md:py-10">
                  <div className="flex items-center gap-5">
                    <span className="step-num text-[1.15rem] leading-none" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px flex-1 bg-gold-ink/18" aria-hidden="true" />
                    <span
                      className="h-1.5 w-1.5 rotate-45 bg-gold"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-6 flex flex-1 flex-col gap-6 md:flex-row md:items-start md:gap-8">
                    <div className="flex flex-1 flex-col">
                      <h3 className="font-display text-[1.55rem] font-semibold leading-[1.12] text-ink transition-colors duration-300 group-hover:text-gold-ink md:text-[1.7rem]">
                        {treatment.title}
                      </h3>
                      <p className="mt-3 text-sm leading-[1.75] text-mute sm:text-[0.95rem]">
                        {treatment.description}
                      </p>
                      <a
                        href={treatment.cta}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link mt-6 self-start"
                      >
                        Saber mais
                        <span className="btn__arrow" aria-hidden="true">
                          <ArrowUpRight />
                        </span>
                      </a>
                    </div>

                    <div className="w-full md:w-[40%] xl:w-[42%]">
                      <ImageFrame
                        src={treatment.img}
                        alt={treatment.alt}
                        ratioClass="aspect-[16/9] w-full md:aspect-[4/3]"
                        className="media-mat"
                        zoom
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

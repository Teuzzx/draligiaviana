import { MAPS_URL, REVIEWS } from '../data/site';
import { Reveal } from '../components/Reveal';
import { SplitWords } from '../components/SplitWords';
import { Button } from '../components/Button';
import { GoogleG } from '../components/icons';

export default function Reviews() {
  return (
    <section
      id="avaliacoes"
      className="border-t border-gold-ink/15"
      aria-label="Avaliações no Google"
    >
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Reveal variant="sm">
              <span className="eyebrow">Avaliações</span>
            </Reveal>

            <Reveal delay={60}>
              <SplitWords
                text="A confiança de quem já foi atendido."
                accentFrom={3}
                className="headline mt-6 text-[2.5rem] text-ink sm:text-[3.2rem] xl:text-[3.5rem]"
              />
            </Reveal>

            <Reveal delay={180} variant="sm" className="mt-9">
              <div
                className="inline-flex flex-wrap items-end gap-x-5 gap-y-3 border-y border-gold-ink/25 py-5"
                aria-label="Nota 5,0 de 5 no Google, com 156 avaliações"
              >
                <p
                  className="font-display text-[3.3rem] font-bold leading-none text-ink"
                  aria-hidden="true"
                >
                  5,0
                </p>
                <div>
                  <p className="text-sm tracking-[0.22em] text-gold-ink" aria-hidden="true">
                    ★★★★★
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-mute">
                    <GoogleG className="h-4 w-4 text-gold-ink" />
                    156 avaliações no Google
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={260} variant="sm" className="mt-9">
              <Button href={MAPS_URL} variant="gold" size="lg" withArrow target="_blank">
                Ver no Google
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {REVIEWS.map(([text, author], i) => (
            <Reveal key={author} delay={i * 70} variant="sm" className="h-full">
              <figure className="review-card">
                <div>
                  <span className="review-card__mark" aria-hidden="true">
                    “
                  </span>
                  <blockquote className="mt-4 text-[0.98rem] leading-[1.75] text-ink/90">
                    {text}
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold-ink">
                  <span className="h-px w-6 bg-gold-ink/60" aria-hidden="true" />
                  {author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

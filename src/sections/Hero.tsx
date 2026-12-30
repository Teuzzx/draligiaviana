import { useEffect, useRef } from 'react';
import { DOCTOR, RETRATO, RETRATO_ALT, WA_AGENDAR } from '../data/site';
import { Reveal } from '../components/Reveal';
import { SplitWords } from '../components/SplitWords';
import { Button } from '../components/Button';
import { ArrowUpRight } from '../components/icons';

export default function Hero() {
  const portraitRef = useRef<HTMLDivElement>(null);

  // Parallax discreto no retrato (máx. ~21px), via CSS var + rAF.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = Math.min(window.scrollY, 720);
      portraitRef.current?.style.setProperty('--hero-shift', `${(y * 0.06).toFixed(2)}px`);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        if (rafId) window.cancelAnimationFrame(rafId);
        portraitRef.current?.style.removeProperty('--hero-shift');
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    mq.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('scroll', onScroll);
      mq.removeEventListener('change', onMotionChange);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="inicio" className="hero relative overflow-hidden" aria-label="Apresentação">
      <div className="hero__glow" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-[calc(100svh-var(--header-h))] max-w-[1320px] items-center gap-12 px-5 pb-16 pt-8 md:px-8 md:pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-12">
        {/* Texto: primeiro no DOM e no mobile; à direita no desktop */}
        <div className="order-1 lg:order-2 lg:col-span-7 xl:pl-4">
          <Reveal variant="sm" immediate delay={40}>
            <span className="eyebrow">Biomédica esteta · Picos — PI</span>
          </Reveal>

          <SplitWords
            as="h1"
            immediate
            accentFrom={6}
            gutterDelay={160}
            wordDelay={62}
            text="Harmonização facial e estética avançada com naturalidade."
            className="hero__title headline mt-6 text-ink"
          />

          <Reveal delay={360} variant="sm" className="mt-7 max-w-[35rem]">
            <p className="text-[1.02rem] leading-[1.75] text-mute sm:text-lg">
              {DOCTOR} realça a beleza que já existe em você, com cuidado individual da avaliação
              ao pós.
            </p>
          </Reveal>

          <Reveal delay={480} variant="sm" className="mt-9">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
              <Button href={WA_AGENDAR} variant="gold" size="lg" withArrow>
                Agendar avaliação
              </Button>
              <a href="#sobre" className="text-link">
                Conhecer a clínica
                <span className="btn__arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={600} variant="sm" className="mt-10 max-w-[36rem]">
            <div className="hero__meta">
              <a
                href="#avaliacoes"
                className="hero__rating"
                aria-label="Nota 5,0 de 5, com 156 avaliações no Google"
              >
                <strong>5,0</strong>
                <span className="hero__stars" aria-hidden="true">
                  ★★★★★
                </span>
                <span>156 avaliações no Google</span>
              </a>
              <span className="hero__meta-sep hidden sm:block" aria-hidden="true" />
              <span>Seg–Sex · 08h às 19h</span>
            </div>
          </Reveal>
        </div>

        {/* Retrato: esquerda no desktop, abaixo do texto no mobile */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <Reveal variant="left" immediate delay={80}>
            <div ref={portraitRef} className="hero__portrait">
              <span className="hero__halo" aria-hidden="true" />
              <figure className="hero__frame">
                <img
                  className="hero__photo"
                  src={RETRATO}
                  alt={RETRATO_ALT}
                  width={625}
                  height={833}
                  loading="eager"
                  decoding="async"
                />
                <figcaption className="hero__badge">
                  <span className="hero__badge-dot" aria-hidden="true" />
                  Estética avançada
                </figcaption>
              </figure>
              <p className="hero__caption">Clínica no bairro Boa Vista, Picos — PI</p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="hero__cue" aria-hidden="true">
        <span className="hero__cue-line" />
        <span className="hero__cue-text">Role para descobrir</span>
      </div>
    </section>
  );
}

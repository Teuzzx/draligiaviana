import { useCallback, useEffect, useRef, useState } from 'react';
import { RESULTS, WA_AGENDAR } from '../data/site';
import { Reveal } from '../components/Reveal';
import { SplitWords } from '../components/SplitWords';
import { Button } from '../components/Button';
import { ChevronLeft, ChevronRight } from '../components/icons';

const AUTOPLAY_MS = 6000;

/**
 * Resultados — galeria de casos reais (fotos, antes/depois e vídeos).
 * Palco (8 col.) + painel editorial com índice por nome (4 col.).
 * Autoplay apenas com a seção visível, pausa no hover/foco, teclado, swipe
 * básico e barra de progresso. Respeita prefers-reduced-motion.
 */
export default function Results() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const count = RESULTS.length;
  const current = RESULTS[index];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener('change', apply);

    const el = regionRef.current;
    if (!el) return () => mq.removeEventListener('change', apply);

    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => setVisible(entry.isIntersecting)),
      { rootMargin: '120px 0px', threshold: 0.25 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      mq.removeEventListener('change', apply);
    };
  }, []);

  // Não troca de slide com um vídeo em tela: o autoplay de 6s cortaria o
  // depoimento no meio.
  const autoplay = visible && !paused && !reduceMotion;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoplay, count]);

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  return (
    <section
      id="resultados"
      className="results-section border-y border-gold/30"
      aria-label="Galeria de procedimentos"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal variant="sm">
              <span className="eyebrow eyebrow--light">Galeria</span>
            </Reveal>
            <Reveal delay={60}>
              <SplitWords
                text="Mais cuidados para você."
                accentFrom={2}
                light
                className="headline mt-6 text-[2.5rem] text-ivory sm:text-[3.2rem] xl:text-[3.8rem]"
              />
            </Reveal>
          </div>
          <Reveal delay={180} variant="sm">
            <p className="max-w-sm text-base leading-relaxed text-ivory/80">
              Conheça outros procedimentos e passe pelas imagens para ver cada um.
            </p>
          </Reveal>
        </div>

        <Reveal delay={100} className="mt-12 md:mt-16">
          <div
            ref={regionRef}
            role="region"
            aria-roledescription="carrossel"
            aria-label="Galeria de procedimentos"
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                go(index - 1);
              }
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                go(index + 1);
              }
            }}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
              touchX.current = null;
            }}
          >
            <div className="grid gap-9 lg:grid-cols-12 lg:gap-12">
              {/* Palco + controles */}
              <div className="lg:col-span-8">
                <div className="result-stage flex overflow-hidden border border-gold/35 shadow-[0_40px_90px_-50px_rgba(0,0,0,0.9)]">
                  <div
                    className="flex w-full flex-none transition-transform duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ transform: `translateX(-${index * 100}%)` }}
                  >
                    {RESULTS.map((slide, i) => (
                      <div
                        key={slide.id}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${i + 1} de ${count} — ${slide.label}`}
                        aria-hidden={i !== index}
                        className="min-w-full"
                      >
                        <div className="relative aspect-[3/2] w-full">
                          <img
                            src={slide.src}
                            alt={slide.alt}
                            loading="lazy"
                            draggable={false}
                            className="absolute inset-0 h-full w-full select-none object-cover"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {!reduceMotion && (
                  <div className="results-progress mt-4" data-paused={!autoplay} aria-hidden="true">
                    <div key={index} className="results-progress__fill" />
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between gap-4">
                  <span className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-gold-soft tabular-nums">
                    {String(index + 1).padStart(2, '0')}{' '}
                    <span className="text-ivory/45">/ {String(count).padStart(2, '0')}</span>
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => go(index - 1)}
                      aria-label="Slide anterior"
                      className="grid h-11 w-11 place-items-center rounded-full border border-gold-soft/40 bg-ivory/5 text-gold-soft transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                    >
                      <ChevronLeft />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(index + 1)}
                      aria-label="Próximo slide"
                      className="grid h-11 w-11 place-items-center rounded-full border border-gold/60 bg-gold text-ink transition-colors hover:border-gold-soft hover:bg-gold-soft"
                    >
                      <ChevronRight />
                    </button>
                  </div>
                </div>
              </div>

              {/* Painel editorial: legenda + índice por nome */}
              <div className="flex flex-col lg:col-span-4">
                <div aria-live="polite">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-gold-bronze">
                    Em destaque
                  </p>
                  <p className="mt-3 font-display text-[1.6rem] font-semibold leading-[1.14] text-ivory sm:text-[1.8rem]">
                    {current.label}
                  </p>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-[1.8] text-ivory/78">
                    {current.note}
                  </p>
                </div>

                <ol className="mt-8 border-t border-gold/20" aria-label="Escolher procedimento">
                  {RESULTS.map((slide, i) => {
                    const isActive = i === index;
                    return (
                      <li key={slide.id}>
                        <button
                          type="button"
                          onClick={() => go(i)}
                          aria-current={isActive ? 'true' : undefined}
                          className={`result-tab group ${isActive ? 'is-active' : ''}`}
                        >
                          <span className="result-tab__num" aria-hidden="true">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="result-tab__name">{slide.label}</span>
                          <span className="result-tab__line" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-8 lg:mt-auto lg:pt-10">
                  <Button href={WA_AGENDAR} variant="gold" size="lg" withArrow>
                    Agendar avaliação
                  </Button>
                  <p className="mt-4 text-[0.62rem] uppercase tracking-[0.24em] text-gold-soft">
                    Indicação somente após avaliação
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

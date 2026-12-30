import { useState } from 'react';
import { FAQS, WA_GERAL } from '../data/site';
import { Reveal } from '../components/Reveal';
import { SplitWords } from '../components/SplitWords';
import { Button } from '../components/Button';
import { WhatsApp } from '../components/icons';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-gold-ink/15" aria-label="Perguntas frequentes">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <Reveal variant="sm">
              <span className="eyebrow">Dúvidas frequentes</span>
            </Reveal>
            <Reveal delay={60}>
              <SplitWords
                text="Perguntas que recebemos com frequência."
                accentFrom={4}
                className="headline mt-6 text-[2.5rem] text-ink sm:text-[3.2rem] xl:text-[3.5rem]"
              />
            </Reveal>
            <Reveal delay={180} variant="sm" className="mt-7">
              <p className="max-w-md text-base leading-relaxed text-mute">
                Não encontrou a sua dúvida? Fale diretamente com a equipe pelo WhatsApp — sem
                compromisso.
              </p>
            </Reveal>
            <Reveal delay={280} variant="sm" className="mt-9">
              <Button href={WA_GERAL} variant="outline" withArrow>
                <WhatsApp className="h-4 w-4" />
                Falar no WhatsApp
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border-t border-gold-ink/25">
            {FAQS.map((faq, i) => {
              const open = openIndex === i;
              return (
                <Reveal key={faq.q} delay={i * 50} variant="sm">
                  <div className="border-b border-gold-ink/20">
                    <h3>
                      <button
                        type="button"
                        className="faq-btn flex w-full items-center justify-between gap-6 py-6 text-left text-ink transition-colors duration-300 hover:text-gold-ink"
                        aria-expanded={open}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-btn-${i}`}
                        onClick={() => setOpenIndex(open ? null : i)}
                      >
                        <span className="font-display text-[1.12rem] font-semibold leading-snug sm:text-[1.25rem]">
                          {faq.q}
                        </span>
                        <span className="faq-icon text-gold-ink" aria-hidden="true" />
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      className={`faq-panel ${open ? 'is-open' : ''}`}
                    >
                      <div className="faq-inner">
                        <p className="max-w-2xl pb-7 pr-10 text-sm leading-[1.75] text-mute sm:text-base">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

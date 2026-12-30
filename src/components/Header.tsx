import { useEffect, useRef, useState } from 'react';
import { HOURS, NAME, NAV, PHONE_DISPLAY, WA_AGENDAR } from '../data/site';
import { Button } from './Button';
import { Menu, WhatsApp, X } from './icons';

const SECTION_IDS = NAV.map((item) => item.href.replace('#', ''));

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>('inicio');
  const progressRef = useRef<HTMLSpanElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Estado do header + fio de progresso de leitura (rAF, sem re-render por pixel).
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 12);

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Marca no menu a seção que cruza a faixa central da viewport.
  // Observa TODAS as seções da página; quando a seção visível não tem link
  // no menu (Avaliações, Como funciona, FAQ), nenhum link fica falso-ativo.
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main > section[id]'),
    ).filter((el) => Boolean(el.id));

    if (!sections.length) return;

    const order = sections.map((section) => section.id);
    const navIds = new Set(SECTION_IDS);
    const visible = new Set<string>();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        const current = order.find((id) => visible.has(id)) ?? null;
        setActive(current && navIds.has(current) ? current : null);
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, []);

  // Menu mobile: trava scroll, torna o resto da página inerte e devolve o foco.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const inertTargets = Array.from(
      document.querySelectorAll<HTMLElement>('main, footer, .wfloat'),
    );
    inertTargets.forEach((el) => el.setAttribute('inert', ''));

    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>('a');
    const focusTimer = window.setTimeout(() => firstLink?.focus({ preventScroll: true }), 140);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      inertTargets.forEach((el) => el.removeAttribute('inert'));
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Fecha o menu se a viewport virar desktop.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header
      className={`site-header ${open ? 'is-menu-open' : ''}`}
      data-scrolled={scrolled || open}
    >
      <div className="site-header__bar">
        <div className="site-header__inner">
          <a
            href="#inicio"
            className="brand"
            aria-label={`${NAME} — voltar ao início`}
            onClick={() => setOpen(false)}
          >
            <span className="brand__mark" aria-hidden="true">
              LV
            </span>
            <span className="brand__text">
              <span className="brand__name">{NAME}</span>
              <span className="brand__sub">Clínica de Estética</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Navegação principal">
            {NAV.map((item) => {
              const id = item.href.replace('#', '');
              return (
                <a
                  key={item.href}
                  className="nav-link"
                  href={item.href}
                  aria-current={active === id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="site-header__actions">
            <Button
              href={WA_AGENDAR}
              variant="gold"
              withArrow
              className="site-header__cta"
            >
              Agendar avaliação
            </Button>
            <button
              ref={toggleRef}
              type="button"
              className="site-header__toggle"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        <span ref={progressRef} className="site-header__progress" aria-hidden="true" />
      </div>

      <div
        id="menu-mobile"
        ref={menuRef}
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <nav className="mobile-menu__nav" aria-label="Navegação mobile">
          {NAV.map((item, index) => {
            const id = item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${90 + index * 45}ms` : '0ms' }}
                className={`mobile-menu__link ${active === id ? 'is-active' : ''}`}
              >
                <span className="mobile-menu__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="mobile-menu__foot">
          <Button href={WA_AGENDAR} variant="gold" withArrow size="lg" className="w-full">
            <WhatsApp className="h-4 w-4" />
            Agendar avaliação
          </Button>
          <p className="mt-5 text-center text-sm text-mute">
            WhatsApp ·{' '}
            <a
              className="font-medium text-ink underline decoration-gold-ink/50 underline-offset-4"
              href={`tel:+55${PHONE_DISPLAY.replace(/\D/g, '')}`}
            >
              {PHONE_DISPLAY}
            </a>
          </p>
          <p className="mt-2 text-center text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-gold-ink">
            {HOURS[0].days} · {HOURS[0].time}
          </p>
        </div>
      </div>
    </header>
  );
}

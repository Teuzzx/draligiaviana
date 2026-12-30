import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  getScrollDirection,
  subscribeScrollDirection,
  type ScrollDirection,
} from '../lib/scrollDirection';

type RevealVariant = 'up' | 'sm' | 'left' | 'right' | 'zoom';

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** up/sm/zoom seguem a direção do scroll; left/right entram pelo eixo X. */
  variant?: RevealVariant;
  /** Atraso em ms para stagger (aplicado só na entrada). */
  delay?: number;
  /** Anima ao montar (hero), sem depender do scroll. */
  immediate?: boolean;
  id?: string;
};

/**
 * Revela ao entrar no viewport e re-arma ao sair: funciona na descida e na
 * subida. A direção do movimento acompanha o scroll (descendo, o bloco vem de
 * baixo; subindo, vem de cima). Respeita prefers-reduced-motion.
 */
export function Reveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  immediate = false,
  id,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [dir, setDir] = useState<ScrollDirection>('down');

  useEffect(() => {
    const unsubscribe = subscribeScrollDirection();
    const el = ref.current;
    if (!el) {
      unsubscribe();
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return unsubscribe;
    }

    if (immediate) {
      const timer = window.setTimeout(() => {
        setDir('down');
        setInView(true);
      }, 90);
      return () => {
        window.clearTimeout(timer);
        unsubscribe();
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const nextDir = getScrollDirection();
          setDir(nextDir);
          setInView(entry.isIntersecting);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      unsubscribe();
    };
  }, [immediate]);

  const style = {
    '--reveal-delay': `${inView ? delay : 0}ms`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      id={id}
      data-dir={dir}
      className={`reveal reveal--${variant} ${inView ? 'is-in' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

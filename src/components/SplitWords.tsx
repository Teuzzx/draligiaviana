import { createElement, useEffect, useRef, useState } from 'react';
import {
  getScrollDirection,
  subscribeScrollDirection,
  type ScrollDirection,
} from '../lib/scrollDirection';

type SplitWordsProps = {
  /** Texto que será dividido em palavras animadas */
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  /** Anima logo ao montar (hero), sem depender de scroll */
  immediate?: boolean;
  /** Atraso entre palavras, em ms */
  wordDelay?: number;
  /** Atraso inicial, em ms */
  gutterDelay?: number;
  /** Índice (0-based) a partir do qual as palavras recebem o acento dourado */
  accentFrom?: number;
  /** Acento claro para títulos sobre fundo escuro */
  light?: boolean;
};

/**
 * Headline com entrada palavra-a-palavra (slide dentro de máscara).
 * Re-arma ao sair do viewport e inverte a direção conforme o scroll.
 * O texto completo fica disponível via aria-label; as palavras são aria-hidden.
 */
export function SplitWords({
  text,
  as = 'h2',
  className = '',
  immediate = false,
  wordDelay = 55,
  gutterDelay = 140,
  accentFrom,
  light = false,
}: SplitWordsProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  const [dir, setDir] = useState<ScrollDirection>('down');

  useEffect(() => {
    const unsubscribe = subscribeScrollDirection();
    const el = ref.current;
    if (!el) {
      unsubscribe();
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true);
      return unsubscribe;
    }

    if (immediate) {
      const timer = window.setTimeout(() => {
        setDir('down');
        setOn(true);
      }, gutterDelay);
      return () => {
        window.clearTimeout(timer);
        unsubscribe();
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setDir(getScrollDirection());
          setOn(entry.isIntersecting);
        });
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.18 },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      unsubscribe();
    };
  }, [immediate, gutterDelay]);

  const words = text.split(' ');

  return createElement(
    as,
    {
      ref,
      className: `split-words ${light ? 'split-words--light' : ''} ${on ? 'is-in' : ''} ${className}`,
      'aria-label': text,
      'data-dir': dir,
    },
    words.map((word, i) => {
      const accent = accentFrom !== undefined && i >= accentFrom;
      return (
        <span key={`${i}-${word}`} className="sw-item" aria-hidden="true">
          <span
            className="sw-word"
            style={{ transitionDelay: on ? `${i * wordDelay}ms` : '0ms' }}
          >
            {accent ? <span className="sw-accent">{word}</span> : word}
          </span>
          {i < words.length - 1 ? '\u00A0' : null}
        </span>
      );
    }),
  );
}

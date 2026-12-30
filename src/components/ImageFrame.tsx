import { useEffect, useRef, useState } from 'react';
import {
  getScrollDirection,
  subscribeScrollDirection,
  type ScrollDirection,
} from '../lib/scrollDirection';

type ImageFrameProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** classe de proporção (ex.: aspect-[4/5]) */
  ratioClass?: string;
  /** aplica zoom suave no hover (desktop) */
  zoom?: boolean;
  /** carrega sem lazy (hero) */
  eager?: boolean;
  caption?: string;
  captionClassName?: string;
};

/**
 * Imagem com reveal por máscara (clip-path inset) que re-arma ao sair do
 * viewport. A máscara abre de cima para baixo na descida e de baixo para cima
 * na subida. Respeita prefers-reduced-motion.
 */
export function ImageFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  ratioClass = 'aspect-[4/5]',
  zoom = false,
  eager = false,
  caption,
  captionClassName = '',
}: ImageFrameProps) {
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

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setDir(getScrollDirection());
          setInView(entry.isIntersecting);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.1 },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      unsubscribe();
    };
  }, []);

  return (
    <figure className={className}>
      <div
        ref={ref}
        data-dir={dir}
        className={`img-mask ${zoom ? 'zoom' : ''} ${inView ? 'is-in' : ''} ${ratioClass} ${imgClassName}`}
      >
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
      {caption && <figcaption className={`mt-3 ${captionClassName}`}>{caption}</figcaption>}
    </figure>
  );
}

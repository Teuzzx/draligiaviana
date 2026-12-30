import { useEffect, useState } from 'react';
import { WA_AGENDAR } from '../data/site';
import { WhatsApp } from './icons';

/** Botão flutuante de WhatsApp — aparece após o primeiro scroll. */
export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={WA_AGENDAR}
      target="_blank"
      rel="noopener noreferrer"
      className={`wfloat ${visible ? 'is-visible' : ''}`}
      aria-label="Agendar avaliação pelo WhatsApp"
    >
      <WhatsApp className="h-6 w-6" />
      <span className="wfloat__tip" role="tooltip">
        Agendar avaliação
      </span>
    </a>
  );
}

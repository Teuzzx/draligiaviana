import { Reveal } from './Reveal';
import { SplitWords } from './SplitWords';

type SectionHeadingProps = {
  label?: string;
  title: string;
  lead?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
};

/** Cabeçalho de seção: rótulo + título serif (palavra a palavra) + lead. */
export function SectionHeading({
  label,
  title,
  lead,
  align = 'left',
  dark = false,
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {label && (
        <Reveal variant="sm">
          <span className={`eyebrow ${dark ? 'eyebrow--light' : ''} ${centered ? 'justify-center' : ''}`}>
            {label}
          </span>
        </Reveal>
      )}
      <Reveal delay={80}>
        <SplitWords
          text={title}
          className={`headline mt-5 text-[2.1rem] sm:text-[2.7rem] lg:text-[3.15rem] ${
            dark ? 'text-ivory' : 'text-ink'
          }`}
        />
      </Reveal>
      {lead && (
        <Reveal delay={200} variant="sm">
          <p className={`mt-6 leading-relaxed text-base sm:text-lg ${dark ? 'text-ivory/80' : 'text-mute'}`}>
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
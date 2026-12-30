import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from './icons';

type Variant = 'primary' | 'gold' | 'light' | 'outline' | 'outline-light';

type CommonProps = {
  variant?: Variant;
  size?: 'md' | 'lg';
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonAsAnchor = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonProps = ButtonAsAnchor | ButtonAsButton;

/** Botão/link com microinterações: press (scale .97), hover arrow, foco visível. */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', withArrow = false, children, className = '', ...rest } = props;

  const classes = `btn btn--${variant} ${size === 'lg' ? 'btn--lg' : ''} ${className}`;
  const inner = (
    <>
      {children}
      {withArrow && (
        <span className="btn__arrow" aria-hidden="true">
          <ArrowUpRight />
        </span>
      )}
    </>
  );

  if (typeof (rest as { href?: unknown }).href === 'string') {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    const external = anchorProps.target === '_blank';
    return (
      <a {...anchorProps} className={classes} rel={external ? 'noopener noreferrer' : anchorProps.rel}>
        {inner}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button {...buttonProps} className={classes}>
      {inner}
    </button>
  );
}

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  showArrow?: boolean;
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function PirateButton({
  variant = 'primary',
  children,
  showArrow = true,
  className = '',
  ...props
}: ButtonProps | AnchorProps) {
  const baseStyles =
    'group relative inline-flex items-center justify-center font-condensed text-sm md:text-[15px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 ease-out cursor-pointer select-none active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#E1C38D] focus-visible:outline-offset-3';

  if (variant === 'secondary') {
    const secondaryOuter = `${baseStyles} btn-bevel bg-[#C8A46B]/65 p-[1px] hover:bg-[#E1C38D] ${className}`;
    const innerContent = (
      <span className="btn-bevel flex w-full items-center justify-center gap-3 bg-[#0D1519] px-7 py-3.5 text-[#EAE3D6] transition-colors duration-200 group-hover:bg-[#102A30] group-hover:text-[#E1C38D]">
        <span>{children}</span>
        {showArrow && (
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        )}
      </span>
    );

    if ('href' in props && props.href) {
      const { href, ...anchorRest } = props as AnchorProps;
      return (
        <a href={href} className={secondaryOuter} {...anchorRest}>
          {innerContent}
        </a>
      );
    }

    return (
      <button type="button" className={secondaryOuter} {...(props as ButtonProps)}>
        {innerContent}
      </button>
    );
  }

  const variantStyles: Record<'primary' | 'ghost', string> = {
    primary:
      'gap-3 btn-bevel bg-[#C8A46B] text-[#080B0C] px-7 py-3.5 hover:bg-[#E1C38D] shadow-[0_10px_28px_rgba(200,164,107,0.22)]',
    ghost:
      'gap-3 text-[#C8A46B] hover:text-[#E1C38D] py-1.5 border-b border-[#C8A46B]/30 hover:border-[#E1C38D]',
  };

  const combined = `${baseStyles} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowRight
          className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if ('href' in props && props.href) {
    const { href, ...anchorRest } = props as AnchorProps;
    return (
      <a href={href} className={combined} {...anchorRest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={combined} {...(props as ButtonProps)}>
      {content}
    </button>
  );
}

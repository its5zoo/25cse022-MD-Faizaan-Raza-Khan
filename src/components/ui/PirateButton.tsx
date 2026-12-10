import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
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
  const elRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const node = elRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.08;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.1;
    node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (elRef.current) {
      elRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center font-condensed text-sm md:text-[15px] font-semibold uppercase tracking-[0.2em] transition-all duration-200 ease-out cursor-pointer select-none active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#E1C38D] focus-visible:outline-offset-3';

  if (variant === 'secondary') {
    const secondaryOuter = `${baseStyles} btn-bevel bg-[#C8A46B]/70 p-[1px] hover:bg-[#E1C38D] ${className}`;
    const innerContent = (
      <span className="btn-bevel relative flex w-full items-center justify-center gap-3 overflow-hidden bg-[#0D1519] px-7 py-3.5 text-[#EAE3D6] transition-colors duration-250 group-hover:bg-[#102A30] group-hover:text-[#E1C38D]">
        <span className="relative z-10">{children}</span>
        {showArrow && (
          <ArrowRight
            className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        )}
      </span>
    );

    if ('href' in props && props.href) {
      const { href, ...anchorRest } = props as AnchorProps;
      return (
        <a
          ref={elRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          className={secondaryOuter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          {...anchorRest}
        >
          {innerContent}
        </a>
      );
    }

    return (
      <button
        ref={elRef as React.RefObject<HTMLButtonElement>}
        type="button"
        className={secondaryOuter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...(props as ButtonProps)}
      >
        {innerContent}
      </button>
    );
  }

  const variantStyles: Record<'primary' | 'ghost', string> = {
    primary:
      'gap-3 btn-bevel btn-metallic-sweep overflow-hidden bg-gradient-to-b from-[#D8B478] to-[#B79156] text-[#080B0C] px-7 py-3.5 hover:from-[#E7CB97] hover:to-[#C8A46B] shadow-[0_12px_30px_rgba(200,164,107,0.22)]',
    ghost:
      'gap-2.5 text-[#C8A46B] hover:text-[#E1C38D] py-1.5 border-b border-[#C8A46B]/35 hover:border-[#E1C38D]',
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
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={combined}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...anchorRest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type="button"
      className={combined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...(props as ButtonProps)}
    >
      {content}
    </button>
  );
}

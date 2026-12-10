import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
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
    'group relative inline-flex items-center justify-center font-condensed text-sm md:text-[15px] font-bold uppercase tracking-[0.16em] transition-all duration-200 ease-out cursor-pointer select-none active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#F3C652] focus-visible:outline-offset-3';

  if (variant === 'secondary') {
    const secondaryOuter = `${baseStyles} btn-bevel bg-[#E2AA28]/75 p-[1px] hover:bg-[#FFFFFF] ${className}`;
    const innerContent = (
      <span className="btn-bevel relative flex w-full items-center justify-center gap-3 overflow-hidden bg-[#0A0F12]/95 px-7 py-3.5 text-[#F2EDE4] transition-colors duration-300 group-hover:bg-[#F7F4EE] group-hover:text-[#080B0C]">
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
      'gap-3 btn-bevel btn-metallic-sweep overflow-hidden bg-gradient-to-b from-[#F0BA34] to-[#D4971B] text-[#080B0C] px-8 py-3.5 hover:from-[#FFFFFF] hover:to-[#F3EFE6] shadow-[0_12px_30px_rgba(226,170,40,0.28)]',
    ghost:
      'gap-2.5 text-[#E2AA28] hover:text-[#FFFFFF] py-1.5 border-b border-[#E2AA28]/40 hover:border-[#FFFFFF]',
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

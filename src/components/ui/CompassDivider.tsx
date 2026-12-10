interface CompassDividerProps {
  label?: string;
  className?: string;
}

export function CompassDivider({ label, className = '' }: CompassDividerProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden={!label}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C8A46B]/45 to-[#C8A46B]/70" />
      <span className="flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 rotate-45 bg-[#C8A46B]" />
        {label ? (
          <span className="font-condensed text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C8A46B]">
            {label}
          </span>
        ) : (
          <span className="h-2.5 w-2.5 rotate-45 border border-[#C8A46B]/80" />
        )}
        <span className="h-1.5 w-1.5 rotate-45 bg-[#C8A46B]" />
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C8A46B]/45 to-[#C8A46B]/70" />
    </div>
  );
}

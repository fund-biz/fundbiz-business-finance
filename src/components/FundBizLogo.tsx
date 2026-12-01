interface FundBizLogoProps {
  variant?: 'light' | 'dark';
}

export function FundBizLogo({variant = 'light'}: FundBizLogoProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        className="w-8 h-7 shrink-0"
        viewBox="0 0 34 30"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="2" y="2" width="6" height="14" rx="3" fill="#1E8A5C" />
        <line
          x1="0"
          x2="34"
          y1="16"
          y2="16"
          stroke={isDarkSurface ? '#DDE3DF' : '#14201B'}
          strokeWidth="2"
        />
        <rect x="11" y="18" width="6" height="8" rx="3" fill="#C4622B" />
        <rect x="20" y="18" width="6" height="10" rx="3" fill="#C4622B" />
        <rect x="29" y="18" width="5" height="6" rx="2.5" fill="#C4622B" />
      </svg>
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          isDarkSurface ? 'text-white' : 'text-ink'
        }`}
      >
        Fund
        <span className={isDarkSurface ? 'text-brand-mint' : 'text-brand'}>
          Biz
        </span>
      </span>
    </span>
  );
}

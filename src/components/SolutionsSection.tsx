import {useState} from 'react';
import {ArrowRight, Banknote, ShieldCheck, Repeat} from 'lucide-react';
import type {ComponentType} from 'react';

interface SolutionCardData {
  index: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  FallbackIcon: ComponentType<{className?: string}>;
}

const SOLUTIONS: SolutionCardData[] = [
  {
    index: '01',
    title: 'Cash Flow Loans',
    description:
      'Designed to smooth short-term working capital pressures across VAT bills, seasonal stock purchases, payroll cycles and supplier deposits without waiting on slow invoice settlement.',
    ctaLabel: 'Explore Cash Flow Loans',
    href: 'https://fundbiz.co.uk/cash-flow-loans/',
    imageSrc: '/src/assets/images/service_cash_flow_loans_1796110950749.jpg',
    imageAlt:
      'UK logistics and operations manager reviewing cash flow schedules on a laptop beside dispatched stock',
    FallbackIcon: Banknote,
  },
  {
    index: '02',
    title: 'Business Loans Without Personal Guarantee',
    description:
      'Commercial facilities structured around your company’s trading history, balance sheet and revenue stability—allowing eligible limited companies and LLPs to borrow without risking personal assets.',
    ctaLabel: 'Explore Non-PG Loans',
    href: 'https://fundbiz.co.uk/business-loan-no-personal-guarantee/',
    imageSrc: '/src/assets/images/service_no_pg_loans_1796110951329.jpg',
    imageAlt:
      'Directors of a UK limited company reviewing commercial loan terms around a glass boardroom table',
    FallbackIcon: ShieldCheck,
  },
  {
    index: '03',
    title: 'Business Line of Credit',
    description:
      'A flexible revolving facility that gives your business an agreed borrowing limit you can draw from, repay and reuse as trading demands shift—paying interest only on funds drawn.',
    ctaLabel: 'Explore Line of Credit',
    href: 'https://fundbiz.co.uk/products/business-line-of-credit/',
    imageSrc: '/src/assets/images/service_line_of_credit_1796110952295.jpg',
    imageAlt:
      'British managing partner reviewing project invoices and revolving working capital on a tablet in a commercial studio',
    FallbackIcon: Repeat,
  },
];

function ServiceImage({
  src,
  alt,
  FallbackIcon,
  title,
}: {
  src: string;
  alt: string;
  FallbackIcon: ComponentType<{className?: string}>;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="aspect-[4/3] w-full bg-gradient-to-br from-surface to-surface-alt flex flex-col items-center justify-center p-6 text-center border-b border-border-hairline">
        <FallbackIcon className="w-9 h-9 text-brand mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-semibold text-ink">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-surface-alt border-b border-border-hairline">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="bg-white py-16 sm:py-20 border-b border-border-hairline"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-brand mb-2">
            Core Commercial Facilities
          </p>
          <h2
            id="solutions-heading"
            className="font-display font-bold text-ink tracking-tight text-[clamp(1.65rem,2.6vw,2.25rem)]"
          >
            Business Finance Solutions
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-ink-muted">
            Practical guides and partner introductions across the working
            capital products most commonly used by established UK trading
            businesses.
          </p>
        </div>

        {/* Three Service Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SOLUTIONS.map((item) => (
            <article
              key={item.href}
              className="group flex flex-col bg-white border border-border-hairline rounded-lg overflow-hidden transition-colors duration-150 hover:border-brand/40"
            >
              <ServiceImage
                src={item.imageSrc}
                alt={item.imageAlt}
                FallbackIcon={item.FallbackIcon}
                title={item.title}
              />

              <div className="p-6 flex flex-col flex-1">
                <span className="font-mono text-xs font-semibold text-ink-subtle tabular-nums">
                  {item.index}
                </span>

                <h3 className="mt-2 font-display text-xl font-bold text-ink leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] leading-[1.6] text-ink-muted flex-1">
                  {item.description}
                </p>

                <div className="mt-6 pt-4 border-t border-border-hairline">
                  <a
                    href={item.href}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 text-sm font-semibold text-brand bg-surface hover:bg-brand hover:text-white rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Lightweight Cash-Flow Infographic */}
        <div className="mt-12 bg-surface border border-border-hairline rounded-lg p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-accent">
                Cash-Flow Timing Illustrated
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-ink">
                Matching Facility Structure to Working Capital Timing
              </h3>
              <p className="mt-2.5 text-sm leading-[1.6] text-ink-muted">
                Timing gaps frequently appear between paying HMRC, suppliers or
                staff and collecting customer invoices. Selecting the right
                facility structure avoids overpaying for long-term debt when a
                short-term or revolving facility fits better.
              </p>
            </div>

            <div className="lg:col-span-7">
              <svg
                viewBox="0 0 640 175"
                className="w-full h-auto"
                role="img"
                aria-label="Infographic showing cash outflows such as stock and VAT, the resulting cash flow gap, matched finance solutions, and incoming invoice settlements"
              >
                {/* Baseline */}
                <line
                  x1="20"
                  y1="100"
                  x2="620"
                  y2="100"
                  stroke="#C3CCC6"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Stage 1: Outflows */}
                <rect
                  x="20"
                  y="24"
                  width="172"
                  height="64"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#D7DDD9"
                  strokeWidth="1.5"
                />
                <rect x="32" y="36" width="6" height="40" rx="3" fill="#C4622B" />
                <text
                  x="48"
                  y="52"
                  fill="#14201B"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  1. Immediate Outgoings
                </text>
                <text
                  x="48"
                  y="70"
                  fill="#5F6D66"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Stock, payroll &amp; VAT due
                </text>

                {/* Arrow 1 -> 2 */}
                <path
                  d="M198 56 L226 56"
                  stroke="#0D5A3C"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M221 51 L227 56 L221 61"
                  fill="none"
                  stroke="#0D5A3C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Stage 2: Working Capital Facility */}
                <rect
                  x="232"
                  y="18"
                  width="184"
                  height="76"
                  rx="6"
                  fill="#0D5A3C"
                />
                <text
                  x="248"
                  y="42"
                  fill="#9FD3B8"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  BRIDGE THE GAP
                </text>
                <text
                  x="248"
                  y="60"
                  fill="#FFFFFF"
                  fontSize="12.5"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  2. Matched Facility
                </text>
                <text
                  x="248"
                  y="78"
                  fill="#DDE3DF"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Cash Flow, Non-PG or LOC
                </text>

                {/* Arrow 2 -> 3 */}
                <path
                  d="M422 56 L450 56"
                  stroke="#0D5A3C"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M445 51 L451 56 L445 61"
                  fill="none"
                  stroke="#0D5A3C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Stage 3: Receivables */}
                <rect
                  x="456"
                  y="24"
                  width="164"
                  height="64"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#D7DDD9"
                  strokeWidth="1.5"
                />
                <rect x="468" y="36" width="6" height="40" rx="3" fill="#1E8A5C" />
                <text
                  x="484"
                  y="52"
                  fill="#14201B"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  3. Revenue Collected
                </text>
                <text
                  x="484"
                  y="70"
                  fill="#5F6D66"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Invoices settled &amp; repaid
                </text>

                {/* Bottom Timeline Labels */}
                <text
                  x="20"
                  y="128"
                  fill="#5F6D66"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  DAY 1: SUPPLIER PAYMENT
                </text>
                <text
                  x="232"
                  y="128"
                  fill="#0D5A3C"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  DAYS 1–90: TRADING CYCLE
                </text>
                <text
                  x="456"
                  y="128"
                  fill="#5F6D66"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  SETTLEMENT: REVOLVES
                </text>

                {/* Subtle Legend */}
                <rect x="20" y="148" width="10" height="10" rx="2" fill="#C4622B" />
                <text
                  x="36"
                  y="157"
                  fill="#44524B"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Cash outflow pressure
                </text>
                <rect x="190" y="148" width="10" height="10" rx="2" fill="#0D5A3C" />
                <text
                  x="206"
                  y="157"
                  fill="#44524B"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Structured working capital
                </text>
                <rect x="382" y="148" width="10" height="10" rx="2" fill="#1E8A5C" />
                <text
                  x="398"
                  y="157"
                  fill="#44524B"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Recovered operating cash flow
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

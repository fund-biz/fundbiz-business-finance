import {ArrowRight} from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Submit Your Business Enquiry',
    description:
      'Share basic details about your UK limited company, LLP or partnership (4+ partners), funding purpose and approximate amount. FundBiz does not run a credit check.',
    illustration: (
      <svg
        viewBox="0 0 120 72"
        className="w-28 h-16"
        aria-hidden="true"
        focusable="false"
      >
        <rect
          x="10"
          y="8"
          width="68"
          height="56"
          rx="6"
          fill="#FFFFFF"
          stroke="#D7DDD9"
          strokeWidth="1.5"
        />
        <rect x="20" y="20" width="32" height="6" rx="3" fill="#0D5A3C" />
        <rect x="20" y="32" width="48" height="4" rx="2" fill="#C3CCC6" />
        <rect x="20" y="42" width="40" height="4" rx="2" fill="#C3CCC6" />
        <rect x="20" y="52" width="24" height="4" rx="2" fill="#1E8A5C" />
        <circle cx="92" cy="48" r="14" fill="#F2F6F3" stroke="#0D5A3C" strokeWidth="1.5" />
        <path
          d="M86 48 L90 52 L98 44"
          fill="none"
          stroke="#0D5A3C"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Introduction to a Finance Partner',
    description:
      'We forward your enquiry to a suitable commercial finance partner we work with, who reviews your requirements and contacts you directly to discuss eligible products.',
    illustration: (
      <svg
        viewBox="0 0 120 72"
        className="w-28 h-16"
        aria-hidden="true"
        focusable="false"
      >
        <rect
          x="8"
          y="16"
          width="36"
          height="40"
          rx="6"
          fill="#FFFFFF"
          stroke="#D7DDD9"
          strokeWidth="1.5"
        />
        <rect x="16" y="26" width="20" height="6" rx="3" fill="#1E8A5C" />
        <rect x="16" y="38" width="14" height="4" rx="2" fill="#C3CCC6" />
        <path
          d="M50 36 L70 36"
          stroke="#C4622B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M65 31 L71 36 L65 41"
          fill="none"
          stroke="#C4622B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="76"
          y="16"
          width="36"
          height="40"
          rx="6"
          fill="#0D5A3C"
        />
        <rect x="84" y="26" width="20" height="6" rx="3" fill="#9FD3B8" />
        <rect x="84" y="38" width="14" height="4" rx="2" fill="#DDE3DF" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Underwriting & Lender Decisions',
    description:
      'Lenders assess formal applications using their own underwriting criteria, carry out any required credit checks with your consent and issue direct funding decisions.',
    illustration: (
      <svg
        viewBox="0 0 120 72"
        className="w-28 h-16"
        aria-hidden="true"
        focusable="false"
      >
        <line
          x1="12"
          y1="54"
          x2="108"
          y2="54"
          stroke="#14201B"
          strokeWidth="1.5"
        />
        <rect x="20" y="34" width="14" height="20" rx="2" fill="#DDE3DF" />
        <rect x="42" y="26" width="14" height="28" rx="2" fill="#1E8A5C" />
        <rect x="64" y="18" width="14" height="36" rx="2" fill="#0D5A3C" />
        <rect x="86" y="10" width="14" height="44" rx="2" fill="#C4622B" />
      </svg>
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-canvas py-16 sm:py-20 border-b border-border-hairline"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-brand mb-2">
              Enquiry to Lending Decision
            </p>
            <h2
              id="how-it-works-heading"
              className="font-display font-bold text-ink tracking-tight text-[clamp(1.65rem,2.6vw,2.25rem)]"
            >
              How FundBiz Works
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-ink-muted">
              A straightforward three-step process connecting eligible UK
              businesses with commercial finance partners—without unnecessary
              paperwork or hidden fees.
            </p>
          </div>

          <a
            href="https://fundbiz.co.uk/how-we-work/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover underline-offset-4 hover:underline whitespace-nowrap shrink-0"
          >
            <span>See full process on How We Work</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Three-Step Infographic */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
          {STEPS.map((item, idx) => (
            <article
              key={item.step}
              className="relative bg-white border border-border-hairline rounded-lg p-6 sm:p-7 flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-border-hairline">
                <span className="font-mono text-sm font-semibold text-accent tabular-nums">
                  Step {item.step}
                </span>
                {item.illustration}
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-ink leading-snug">
                {item.title}
              </h3>

              <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-ink-muted">
                {item.description}
              </p>

              {idx < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-surface border border-border-hairline items-center justify-center text-brand"
                >
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-start">
          <a
            href="https://fundbiz.co.uk/how-we-work/"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-ink bg-white border border-border-hairline hover:border-brand hover:text-brand rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Read More About How FundBiz Works</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

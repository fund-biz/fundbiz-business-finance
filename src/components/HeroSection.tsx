import {useState} from 'react';
import {ArrowRight, Building2} from 'lucide-react';

const HERO_IMAGE_SRC = '/src/assets/images/hero_uk_finance_boardroom_1796110949962.jpg';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-canvas border-b border-border-hairline"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-brand tracking-normal mb-3">
              UK Commercial Finance Information
            </p>

            <h1
              id="hero-heading"
              className="font-display font-bold text-ink tracking-tight leading-[1.12] text-[clamp(2.25rem,3.8vw,3.35rem)]"
            >
              UK Business Finance, Explained by FundBiz
            </h1>

            <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-ink-muted max-w-[58ch]">
              FundBiz is an independent business finance information and enquiry
              platform built specifically for{' '}
              <strong className="font-semibold text-ink">
                UK limited companies, LLPs and partnerships with four or more
                partners
              </strong>
              . Compare commercial funding structures, understand why lenders
              decline applications and explore suitable options without an
              upfront credit search.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://fundbiz.co.uk/contact/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-brand hover:bg-brand-hover rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Check Your Finance Options</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="https://fundbiz.co.uk/how-we-work/"
                className="inline-flex items-center justify-center px-4 py-3.5 text-sm sm:text-base font-semibold text-ink hover:text-brand underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                How FundBiz works
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-border-hairline flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-ink-subtle">
              <span>UK Limited Companies</span>
              <span aria-hidden="true">·</span>
              <span>LLPs</span>
              <span aria-hidden="true">·</span>
              <span>Partnerships (4+ Partners)</span>
              <span aria-hidden="true">·</span>
              <span>No Credit Check to Enquire</span>
            </div>
          </div>

          {/* Right Media & Lightweight Cash-Flow Strip */}
          <div className="lg:col-span-6 flex flex-col bg-white border border-border-hairline rounded-lg overflow-hidden">
            <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] bg-surface-alt overflow-hidden">
              {!imgError ? (
                <img
                  src={HERO_IMAGE_SRC}
                  alt="Two UK limited company directors reviewing commercial finance documentation and cash flow projections in a British office"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover scale-[1.26] origin-bottom-right"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-surface to-surface-alt">
                  <Building2
                    className="w-10 h-10 text-brand mb-3"
                    aria-hidden="true"
                  />
                  <p className="font-display font-semibold text-ink">
                    UK Commercial Funding Overview
                  </p>
                </div>
              )}
            </div>

            {/* Lightweight SVG Cash-Flow Horizon Illustration */}
            <div className="px-5 py-4 bg-white border-t border-border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-ink">
                  Bridging Trading Cash-Flow Cycles
                </p>
                <p className="text-xs text-ink-subtle mt-0.5">
                  Comparing working capital, non-guarantee loans and revolving
                  credit lines
                </p>
              </div>
              <svg
                className="w-44 h-10 shrink-0"
                viewBox="0 0 180 40"
                role="img"
                aria-label="Illustration of balanced cash flow outgoings and inflows over a trading horizon"
              >
                <line
                  x1="4"
                  y1="20"
                  x2="176"
                  y2="20"
                  stroke="#D7DDD9"
                  strokeWidth="1.5"
                />
                <rect x="12" y="8" width="12" height="12" rx="2" fill="#1E8A5C" />
                <rect x="30" y="4" width="12" height="16" rx="2" fill="#0D5A3C" />
                <rect x="48" y="20" width="12" height="10" rx="2" fill="#C4622B" />
                <rect x="66" y="20" width="12" height="14" rx="2" fill="#C4622B" />
                <rect x="84" y="10" width="12" height="10" rx="2" fill="#1E8A5C" />
                <rect x="102" y="6" width="12" height="14" rx="2" fill="#0D5A3C" />
                <rect x="120" y="20" width="12" height="8" rx="2" fill="#C4622B" />
                <rect x="138" y="7" width="12" height="13" rx="2" fill="#1E8A5C" />
                <rect x="156" y="3" width="12" height="17" rx="2" fill="#0D5A3C" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

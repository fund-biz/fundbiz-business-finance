import {ArrowRight} from 'lucide-react';
import {FundBizLogo} from './FundBizLogo';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-16 sm:py-20 border-b border-border-hairline"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Brand Introduction */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-brand mb-2">
              Independent Finance Information
            </p>
            <h2
              id="about-heading"
              className="font-display font-bold text-ink tracking-tight text-[clamp(1.65rem,2.6vw,2.25rem)]"
            >
              About FundBiz
            </h2>
            <p className="mt-4 text-base leading-[1.68] text-ink-muted max-w-[65ch]">
              FundBiz publishes plain-English guides, lender profiles and
              product comparisons designed for UK limited companies, LLPs and
              larger partnerships. Our objective is to help business owners
              understand commercial borrowing structures—from cash flow loans
              and non-personal-guarantee lending to revolving lines of
              credit—before approaching the market.
            </p>
            <p className="mt-4 text-base leading-[1.68] text-ink-muted max-w-[65ch]">
              Operated by{' '}
              <strong className="font-semibold text-ink">
                Best Business Loans Ltd
              </strong>
              , FundBiz focuses on transparency so directors know what lenders
              assess, why applications can be declined and how introductions
              work.
            </p>

            <div className="mt-6">
              <a
                href="https://fundbiz.co.uk/about/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover underline-offset-4 hover:underline whitespace-nowrap shrink-0"
              >
                <span>Learn more about FundBiz</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Regulatory & Commission Transparency Box */}
          <aside
            aria-label="Important regulatory and funding disclosure"
            className="lg:col-span-5 bg-surface border border-border-hairline rounded-lg p-6 sm:p-7"
          >
            <h3 className="font-display text-lg font-bold text-ink">
              Important Information &amp; How We Are Funded
            </h3>
            <p className="mt-3 text-sm leading-[1.65] text-ink-muted">
              <strong className="font-semibold text-ink">
                FundBiz is not a lender
              </strong>{' '}
              and does not provide financial advice or make underwriting
              decisions. We operate as an information and enquiry introduction
              platform for commercial finance.
            </p>
            <p className="mt-3 text-sm leading-[1.65] text-ink-muted">
              If you submit an enquiry, we pass your business details to one of
              the finance partners we work with, who may contact you about your
              options. FundBiz{' '}
              <strong className="font-semibold text-ink">
                may receive a commission or introductory fee
              </strong>{' '}
              from those finance partners if funding is arranged. This does not
              increase the cost of your finance, and we never run credit checks
              ourselves.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function FinalCtaAndFooter() {
  return (
    <>
      {/* Final CTA Section */}
      <section
        aria-labelledby="final-cta-heading"
        className="bg-surface py-14 sm:py-16 border-b border-border-hairline"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2
              id="final-cta-heading"
              className="font-display font-bold text-ink tracking-tight text-[clamp(1.5rem,2.4vw,2rem)]"
            >
              Ready to Explore Commercial Funding Options?
            </h2>
            <p className="mt-2.5 text-base leading-[1.6] text-ink-muted">
              Submit a short business enquiry with FundBiz for UK limited
              companies, LLPs and partnerships with four or more partners. No
              credit check is performed by FundBiz.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="https://fundbiz.co.uk/contact/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-brand hover:bg-brand-hover rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Check Your Finance Options</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            {/* Brand & Entity Summary */}
            <div className="md:col-span-5">
              <a
                href="https://fundbiz.co.uk/"
                className="inline-flex items-center rounded-sm"
                aria-label="FundBiz Home"
              >
                <FundBizLogo variant="dark" />
              </a>
              <p className="mt-4 text-sm leading-[1.65] text-white/75 max-w-sm">
                UK business finance information and enquiry platform for UK
                limited companies, LLPs and partnerships with four or more
                partners.
              </p>

              <dl className="mt-5 space-y-1.5 text-xs text-white/80 tabular-nums">
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-white/60">Operator:</dt>
                  <dd className="font-medium text-white">
                    Best Business Loans Ltd
                  </dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-white/60">Company number:</dt>
                  <dd className="font-mono text-white">16833937</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-white/60">ICO registration:</dt>
                  <dd className="font-mono text-white">ZC151816</dd>
                </div>
              </dl>
            </div>

            {/* Essential Navigation */}
            <nav
              aria-label="Footer navigation"
              className="md:col-span-3 space-y-3"
            >
              <h3 className="font-display text-sm font-semibold text-white">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <a
                    href="https://fundbiz.co.uk/"
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="https://fundbiz.co.uk/about/"
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="https://fundbiz.co.uk/how-we-work/"
                    className="hover:text-white transition-colors"
                  >
                    How We Work
                  </a>
                </li>
                <li>
                  <a
                    href="https://fundbiz.co.uk/contact/"
                    className="hover:text-white transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </nav>

            {/* Finance Solutions */}
            <nav
              aria-label="Business finance solutions"
              className="md:col-span-4 space-y-3"
            >
              <h3 className="font-display text-sm font-semibold text-white">
                Business Finance Solutions
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <a
                    href="https://fundbiz.co.uk/cash-flow-loans/"
                    className="hover:text-white transition-colors"
                  >
                    Cash Flow Loans
                  </a>
                </li>
                <li>
                  <a
                    href="https://fundbiz.co.uk/business-loan-no-personal-guarantee/"
                    className="hover:text-white transition-colors"
                  >
                    Business Loans Without Personal Guarantee
                  </a>
                </li>
                <li>
                  <a
                    href="https://fundbiz.co.uk/products/business-line-of-credit/"
                    className="hover:text-white transition-colors"
                  >
                    Business Line of Credit
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="pt-6 text-xs leading-relaxed text-white/65">
            &copy; {new Date().getFullYear()} FundBiz. Operated by Best Business
            Loans Ltd (Company number: 16833937 · ICO registration: ZC151816).
            FundBiz is not a lender and does not run credit checks. We may
            receive commission or an introductory fee from finance partners when
            funding is arranged.
          </div>
        </div>
      </footer>
    </>
  );
}

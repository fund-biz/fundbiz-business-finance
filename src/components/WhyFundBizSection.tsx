const BRAND_STATS = [
  {
    value: '81',
    label: 'Lender profiles',
    detail:
      'Independent summaries of UK commercial lenders, product appetites and eligibility rules.',
  },
  {
    value: '23',
    label: 'Decline reasons explained',
    detail:
      'Practical breakdowns of underwriting hurdles including thin files, CCJs and HMRC arrears.',
  },
  {
    value: '17',
    label: 'Asset finance types',
    detail:
      'Clear comparisons of hire purchase, finance leases, refinancing and equipment funding.',
  },
  {
    value: 'No',
    label: 'Credit checks by FundBiz',
    detail:
      'Enquiring through FundBiz never places a credit search on your business or directors.',
  },
];

export function WhyFundBizSection() {
  return (
    <section
      id="why-fundbiz"
      aria-labelledby="why-fundbiz-heading"
      className="bg-brand-dark text-white py-16 sm:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-brand-mint tracking-wide mb-2">
            Built for Transparency
          </p>
          <h2
            id="why-fundbiz-heading"
            className="font-display font-bold text-white tracking-tight text-[clamp(1.65rem,2.6vw,2.25rem)]"
          >
            Why FundBiz?
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-white/80">
            Before submitting an application, UK company directors and LLP
            partners deserve clear, factual information on how commercial
            underwriting works.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {BRAND_STATS.map((stat) => (
            <div key={stat.label} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div className="font-mono text-4xl sm:text-[42px] font-semibold text-brand-mint tabular-nums leading-none">
                {stat.value}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                {stat.label}
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-white/75">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

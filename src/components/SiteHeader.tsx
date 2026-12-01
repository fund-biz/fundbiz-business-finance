import {useEffect, useRef, useState} from 'react';
import {ChevronDown, Menu, X, ArrowUpRight} from 'lucide-react';
import {FundBizLogo} from './FundBizLogo';

const SERVICE_LINKS = [
  {
    label: 'Cash Flow Loans',
    description: 'Short-term working capital for trading gaps and seasonal stock',
    href: 'https://fundbiz.co.uk/cash-flow-loans/',
  },
  {
    label: 'Business Loans Without Personal Guarantee',
    description: 'Commercial borrowing assessed on business performance',
    href: 'https://fundbiz.co.uk/business-loan-no-personal-guarantee/',
  },
  {
    label: 'Business Line of Credit',
    description: 'Revolving funding drawn only when your company needs it',
    href: 'https://fundbiz.co.uk/products/business-line-of-credit/',
  },
];

export function SiteHeader() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-border-hairline">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="https://fundbiz.co.uk/"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-sm"
          aria-label="FundBiz Home"
        >
          <FundBizLogo variant="light" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
          aria-label="Primary navigation"
        >
          <a
            href="https://fundbiz.co.uk/"
            className="hover:text-brand underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-1"
          >
            Home
          </a>
          <a
            href="https://fundbiz.co.uk/about/"
            className="hover:text-brand underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-1"
          >
            About Us
          </a>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 hover:text-brand transition-colors duration-150 whitespace-nowrap shrink-0 py-1 cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180 text-brand' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div
                  role="menu"
                  aria-label="Business finance services"
                  className="bg-white border border-border-hairline rounded-lg shadow-lg p-2"
                >
                  {SERVICE_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-md px-3.5 py-2.5 hover:bg-surface transition-colors duration-150 group"
                    >
                      <span className="flex items-center justify-between text-sm font-semibold text-ink group-hover:text-brand">
                        <span>{item.label}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0 ml-2"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="block text-xs text-ink-subtle mt-0.5 leading-relaxed">
                        {item.description}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="https://fundbiz.co.uk/contact/"
            className="hover:text-brand underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-1"
          >
            Contact Us
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://fundbiz.co.uk/contact/"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Check Your Finance Options
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-ink hover:bg-surface transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-border-hairline px-4 py-4 space-y-1"
        >
          <a
            href="https://fundbiz.co.uk/"
            className="flex items-center min-h-[44px] px-3 rounded-md text-sm font-medium text-ink hover:bg-surface"
          >
            Home
          </a>
          <a
            href="https://fundbiz.co.uk/about/"
            className="flex items-center min-h-[44px] px-3 rounded-md text-sm font-medium text-ink hover:bg-surface"
          >
            About Us
          </a>

          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              aria-expanded={mobileServicesOpen}
              className="w-full flex items-center justify-between min-h-[44px] px-3 rounded-md text-sm font-medium text-ink hover:bg-surface"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  mobileServicesOpen ? 'rotate-180 text-brand' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {mobileServicesOpen && (
              <div className="pl-4 pr-2 py-1 space-y-1 border-l border-border-hairline ml-3">
                {SERVICE_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="flex items-center min-h-[44px] px-3 rounded-md text-sm text-ink-muted hover:text-brand hover:bg-surface"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="https://fundbiz.co.uk/contact/"
            className="flex items-center min-h-[44px] px-3 rounded-md text-sm font-medium text-ink hover:bg-surface"
          >
            Contact Us
          </a>

          <div className="pt-2">
            <a
              href="https://fundbiz.co.uk/contact/"
              className="flex items-center justify-center min-h-[44px] w-full px-4 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-md transition-colors"
            >
              Check Your Finance Options
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {SiteHeader} from './components/SiteHeader';
import {HeroSection} from './components/HeroSection';
import {SolutionsSection} from './components/SolutionsSection';
import {WhyFundBizSection} from './components/WhyFundBizSection';
import {HowItWorksSection} from './components/HowItWorksSection';
import {AboutSection, FinalCtaAndFooter} from './components/AboutAndFooter';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-brand focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <SolutionsSection />
        <WhyFundBizSection />
        <HowItWorksSection />
        <AboutSection />
      </main>

      <FinalCtaAndFooter />
    </div>
  );
}

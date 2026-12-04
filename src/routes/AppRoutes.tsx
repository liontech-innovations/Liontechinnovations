import { useEffect, useState } from 'react';
import { ResearchPage } from '../pages/ResearchPage';
import { ResearchArticlePage } from '../pages/ResearchArticlePage';
import { researchArticleByPath, researchArticles } from '../content/research';
import LegacySite from '../legacy/LegacySite';
import { MarketingLayout } from '../components/layout/MarketingLayout';
import { AboutPage } from '../pages/AboutPage';
import { AIBusinessReadinessPage } from '../pages/AIBusinessReadinessPage';
import { AIVisibilitySnapshotPage } from '../pages/AIVisibilitySnapshotPage';
import { CompanyBrainPage } from '../pages/CompanyBrainPage';
import { ContactPage } from '../pages/ContactPage';
import { DevFixPage } from '../pages/DevFixPage';
import { EnquiryPagePackagePage } from '../pages/EnquiryPagePackagePage';
import { HomePage } from '../pages/HomePage';
import { ZimbabwePage } from '../pages/ZimbabwePage';
import { ZimbabweIndustryPage } from '../pages/ZimbabweIndustryPage';
import { zimbabweIndustryByPath, zimbabweIndustryRoutes } from '../content/zimbabweIndustries';
import { MethodologyPage } from '../pages/MethodologyPage';
import { MonitoringPage } from '../pages/MonitoringPage';
import { ReadinessFixSprintPage } from '../pages/ReadinessFixSprintPage';
import { IndustriesDirectoryPage } from '../pages/IndustriesDirectoryPage';
import { IndustryPage } from '../pages/IndustryPage';
import { SignatureInstallPage } from '../pages/SignatureInstallPage';
import { industriesDirectorySeo, createIndustrySeo } from '../content/industries/seo';
import { industryPageByPath, programmaticRoutes } from '../content/industries';
import { RouteLink } from '../components/ui/RouteLink';
import { scrollToHash } from '../lib/navigation';
import { useSeo } from '../lib/seo';
import { TendersPage } from '../pages/TendersPage';
import { TenderSupportPage } from '../pages/TenderSupportPage';
import { tenderHubVisible, tenderPageByPath, tenderRoutes } from '../content/tenders';

const marketingRoutes = {
  '/research': ResearchPage,
  '/': HomePage,
  '/ai-visibility-snapshot': AIVisibilitySnapshotPage,
  '/enquiry-page-package': EnquiryPagePackagePage,
  '/ai-business-readiness': AIBusinessReadinessPage,
  '/readiness-fix-sprint': ReadinessFixSprintPage,
  '/monitoring': MonitoringPage,
  '/company-brain': CompanyBrainPage,
  '/methodology': MethodologyPage,
  '/about': AboutPage,
  '/contact': ContactPage,
  '/dev-fix': DevFixPage,
  '/zimbabwe': ZimbabwePage,
} as const;

const legacyRoutes = new Set([
  '/privacy-policy',
  '/terms-and-conditions',
  '/uk-ai-infrastructure',
  '/saas-platform-development',
  '/ai-intake-systems',
  '/lead-recovery',
  '/roofing-brief',
  '/careops/lost-enquiry-recovery',
  '/careops/command-centre',
]);

function usePathname() {
  const [pathname, setPathname] = useState(window.location.pathname.replace(/\/$/, '') || '/');

  useEffect(() => {
    const update = () => setPathname(window.location.pathname.replace(/\/$/, '') || '/');
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);

  return pathname;
}

function useRouteHashScroll(pathname: string) {
  useEffect(() => {
    if (!window.location.hash) return;

    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => scrollToHash(window.location.hash));
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
    };
  }, [pathname]);
}

function NotFoundPage() {
  useSeo({ title: 'Page Not Found | LionTech Innovations', description: 'The requested LionTech page could not be found.', path: window.location.pathname });
  return (
    <MarketingLayout>
      <section className="lt-page-intro">
        <div className="lt-shell lt-page-intro-inner">
          <p className="lt-eyebrow">404</p>
          <h1>That page is not available.</h1>
          <p className="lt-page-lede">Return to LionTech AI Business Readiness.</p>
          <RouteLink className="lt-button lt-button-primary" href="/">Back to home</RouteLink>
        </div>
      </section>
    </MarketingLayout>
  );
}

function IndustriesRoutePage() {
  useSeo(industriesDirectorySeo);
  return <IndustriesDirectoryPage />;
}

function ProgrammaticIndustryRoute({ pathname }: { pathname: string }) {
  const page = industryPageByPath.get(pathname);
  if (!page) return <NotFoundPage />;
  useSeo(createIndustrySeo(page));
  return <IndustryPage page={page} />;
}

export function AppRoutes() {
  const pathname = usePathname();
  useRouteHashScroll(pathname);

  if (legacyRoutes.has(pathname)) return <LegacySite />;

  const researchArticle = researchArticleByPath.get(pathname);
  if (researchArticle) return <MarketingLayout><ResearchArticlePage key={pathname} article={researchArticle} /></MarketingLayout>;

  if (tenderHubVisible) {
    if (pathname === '/tenders') return <MarketingLayout><TendersPage /></MarketingLayout>;
    const tenderPage = tenderPageByPath.get(pathname);
    if (tenderPage) return <MarketingLayout><TenderSupportPage key={pathname} page={tenderPage} /></MarketingLayout>;
  }

  if (pathname === '/email/signature-install') return <SignatureInstallPage />;

  if (pathname === '/industries') {
    return <MarketingLayout><IndustriesRoutePage /></MarketingLayout>;
  }

  const zimbabweIndustry = zimbabweIndustryByPath.get(pathname);
  if (zimbabweIndustry) {
    return <MarketingLayout market="zimbabwe"><ZimbabweIndustryPage industry={zimbabweIndustry} /></MarketingLayout>;
  }

  if (industryPageByPath.has(pathname)) {
    return <MarketingLayout><ProgrammaticIndustryRoute pathname={pathname} /></MarketingLayout>;
  }

  const Page = marketingRoutes[pathname as keyof typeof marketingRoutes];
  if (!Page) return <NotFoundPage />;

  return (
    <MarketingLayout market={pathname === '/zimbabwe' ? 'zimbabwe' : undefined}>
      <Page />
    </MarketingLayout>
  );
}

export const routeInventory = {
  marketing: Object.keys(marketingRoutes),
  legacy: Array.from(legacyRoutes),
  static: ['/links', '/careops/free-check', '/careops/free-check/thanks.html'],
  internal: ['/email/signature-install'],
  programmatic: [...researchArticles.map(article => article.path), '/industries', ...programmaticRoutes, ...zimbabweIndustryRoutes, ...tenderRoutes],
} as const;

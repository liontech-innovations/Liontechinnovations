import { ArrowUpRight, Check } from 'lucide-react';
import { devFixPackages } from '../../content/devFix';
import { RouteLink } from '../ui/RouteLink';
import { RouteHeading, RouteSection } from './RoutePageSections';

export function DevFixPackages() {
  return (
    <RouteSection id="packages" className="lt-dev-fix-packages">
      <RouteHeading eyebrow="LIONTECH DEV FIX DESK" title="Fixed-price repair packages" description="Choose the smallest package that matches the problem. For unclear issues, start with our £100 Christmas diagnostic." />
      <div className="lt-dev-fix-package-grid">
        {devFixPackages.map((item, index) => (
          <article className={'lt-standard-card lt-dev-fix-package' + (index === 0 ? ' lt-dev-fix-christmas' : '')} key={item.name}>
            {index === 0 && <div className="lt-dev-fix-seasonal-label">
              <svg viewBox="0 0 40 32" width="30" height="24" aria-hidden="true" focusable="false">
                <path d="M5 23C9 9 18 3 27 5c6 1 9 5 9 11l-8-4-5 12Z" fill="#d64545"/>
                <path d="M6 21c7 1 13 2 20 1l2 6c-8 2-16 1-24-1Z" fill="#fff8e9"/>
                <circle cx="35" cy="16" r="4.5" fill="#fff8e9"/>
              </svg>
              <span>Christmas special</span>
            </div>}
            <h3>{item.name}</h3>
            <div className="lt-dev-fix-price-row">{index === 0 && <del className="lt-dev-fix-previous-price">£150</del>}<strong className="lt-dev-fix-price">{item.price}</strong></div>
            <p className="lt-dev-fix-turnaround">{item.turnaround}</p>
            <p>{item.bestFor}</p>
            <ul>{item.includes.map((line) => <li key={line}><Check size={16} aria-hidden="true" /><span>{line}</span></li>)}</ul>
            <RouteLink className="lt-button lt-button-primary" href={item.href}>{item.cta}<ArrowUpRight size={16} aria-hidden="true" /></RouteLink>
            {index === 0 && <p className="lt-dev-fix-seasonal-date">Christmas offer until 24 December 2026. Further work quoted separately.</p>}
          </article>
        ))}
      </div>
      <p className="lt-dev-fix-note">Prices are fixed-scope starting packages. Work starts after payment, access, and scope confirmation. If the issue is larger than the package, LionTech will confirm options before extra work is done.</p>
    </RouteSection>
  );
}

import { enquiryPagePackage } from '../../content/enquiryPagePackage';
import { RouteLink } from '../ui/RouteLink';
import { RouteSection } from './RoutePageSections';

export function EnquiryPagePackageCard() {
  return (
    <RouteSection id="enquiry-page-package" tone="soft">
      <article className="lt-commercial-card lt-enquiry-package-card">
        <header>
          <p className="lt-kicker">FOR HOME-SERVICE BUSINESSES</p>
          <h2>{enquiryPagePackage.name}</h2>
          <p>{enquiryPagePackage.summary}</p>
        </header>
        <div className="lt-enquiry-package-content">
          <p className="lt-enquiry-package-price"><strong>{enquiryPagePackage.price}</strong><span>total · one-off · paid upfront</span></p>
          <ul className="lt-enquiry-package-list">
            {enquiryPagePackage.cardInclusions.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p>For builders, roofers, plumbers, electricians and other home-service businesses. We confirm the scope, content, access, launch date and hosting costs before payment.</p>
        </div>
        <footer>
          <RouteLink className="lt-button lt-button-primary" href={enquiryPagePackage.path}>
            View the £500 package
          </RouteLink>
        </footer>
      </article>
    </RouteSection>
  );
}

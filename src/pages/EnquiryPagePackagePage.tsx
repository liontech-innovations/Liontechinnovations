import { PageHero, RouteHeading, RouteSection } from '../components/sections/RoutePageSections';
import { RouteLink } from '../components/ui/RouteLink';
import { enquiryPagePackage } from '../content/enquiryPagePackage';
import { routeSeo } from '../content/routeSeo';
import { useSeo } from '../lib/seo';

export function EnquiryPagePackagePage() {
  useSeo(routeSeo['/enquiry-page-package']);

  return (
    <>
      <PageHero
        eyebrow="ONE BUSINESS · ONE AGREED SCOPE"
        title={enquiryPagePackage.name}
        description={enquiryPagePackage.summary}
      >
        <RouteLink className="lt-button lt-button-primary" href="/enquiry-page-package#package-scope">
          Review scope and price
        </RouteLink>
        <a className="lt-button lt-button-secondary" href={enquiryPagePackage.contactUrl}>Confirm scope by email</a>
      </PageHero>

      <RouteSection id="package-scope">
        <RouteHeading eyebrow="THE PACKAGE" title="What £500 includes" description={enquiryPagePackage.priceNote} />
        <div className="lt-enquiry-package-deliverables">
          <article className="lt-standard-card lt-enquiry-package-detail">
            <h3>Your branded enquiry page</h3>
            <ul className="lt-enquiry-package-list">
              {enquiryPagePackage.pageInclusions.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
          <article className="lt-standard-card lt-enquiry-package-detail">
            <h3>Your focused AI visibility check</h3>
            <ul className="lt-enquiry-package-list">
              {enquiryPagePackage.checkInclusions.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </div>
      </RouteSection>

      <RouteSection id="before-payment" tone="soft">
        <RouteHeading eyebrow="BEFORE PAYMENT" title="Agree the details with us first" description="The page, review and launch arrangements should fit your business. We confirm these in writing before you pay." />
        <ol className="lt-enquiry-package-steps">
          {enquiryPagePackage.beforePayment.map((step) => (
            <li key={step.title}><h3>{step.title}</h3><p>{step.detail}</p></li>
          ))}
        </ol>
      </RouteSection>

      <RouteSection id="package-terms">
        <RouteHeading eyebrow="PACKAGE SCOPE" title="A clear agreement for this service" />
        <div className="lt-enquiry-package-terms">
          <p>This is a separately commissioned LionTech service for one business. The package scope on this page and our agreed written order confirmation define this engagement, including delivery, launch and any cancellation arrangements. General website descriptions of our other services do not change this package scope.</p>
          <h3>Page delivery and handover</h3>
          <p>The price covers one campaign page, a text-only enquiry form routed to one nominated inbox and one consolidated round of revisions within the agreed brief. We deploy the page to one agreed compatible hosting destination and provide the source files and handover notes. Live photo or file uploads, a full website rebuild, extra pages, bespoke calculators, CRM integrations, booking systems, SMS, ongoing maintenance and additional revisions are outside this package and need a separate agreement.</p>
          <h3>For agencies</h3>
          <p>You can commission this package for one agreed client business. The £500 covers that one client, with the same page, inbox, revision, deployment and AI check limits. We confirm the client, branding, content, access and handover arrangements in the written scope before payment. Additional client builds require a separate agreement.</p>
          <h3>Hosting and other ongoing costs</h3>
          <p>Domain registration, hosting and any third-party service charges are not included in the £500. We confirm the intended setup, who pays any ongoing costs and the access needed before payment. There is no recurring LionTech fee in this package.</p>
          <h3>What the AI check tells you</h3>
          <p>The check records 10 outputs from the agreed sample at the time of review. AI responses can change. We review the business facts and sources in that sample and include up to two sampled competitors, a concise evidence note and up to five recommendations. The package does not promise a minimum number of findings, leads, bookings or rankings.</p>
          <p>Our <RouteLink href="/ai-visibility-snapshot">full AI Visibility Snapshot</RouteLink> is available separately. Its wider deliverables, review call, Minimum-5 Guarantee and Fix Sprint credit are not included in this focused check.</p>
          <h3>Further work</h3>
          <p>We agree and price any extra implementation or ongoing service separately before it starts. Payment for this package does not replace or amend a different offer unless we expressly agree that in writing.</p>
        </div>
      </RouteSection>

      <RouteSection id="payment" tone="soft">
        <div className="lt-commercial-card lt-enquiry-package-card">
          <header>
            <p className="lt-kicker">AFTER WRITTEN SCOPE CONFIRMATION</p>
            <h2 id="enquiry-package-payment-heading">Ready to commission your package?</h2>
          </header>
          <div className="lt-enquiry-package-content">
            <p className="lt-enquiry-package-price"><strong>{enquiryPagePackage.price}</strong><span>total · one-off · paid upfront</span></p>
            <p id="enquiry-package-payment-help">Please pay only after we have confirmed your written scope, delivery and launch dates, content, access, hosting arrangements and any third-party costs. If any detail is still open, email us before continuing.</p>
          </div>
          <footer>
            <form action={enquiryPagePackage.paymentUrl} method="get" aria-labelledby="enquiry-package-payment-heading" className="lt-enquiry-package-payment">
              <div className="lt-enquiry-package-confirmation">
                <input type="checkbox" id="enquiry-package-scope-confirmed" name="scope_confirmed" value="yes" required aria-describedby="enquiry-package-payment-help" />
                <label htmlFor="enquiry-package-scope-confirmed">I have agreed the written scope with LionTech (required).</label>
              </div>
              <button type="submit" className="lt-button lt-button-primary">Continue to Stripe — £500</button>
              <a href={enquiryPagePackage.contactUrl}>Confirm scope by email</a>
            </form>
          </footer>
        </div>
      </RouteSection>
    </>
  );
}

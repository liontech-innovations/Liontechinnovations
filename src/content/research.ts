import { company } from './company';
import { breadcrumbSchema, organizationSchema } from '../lib/schema';
import type { SeoConfig } from '../lib/seo';

export type ResearchArticle = {
  slug: string; path: string; title: string; description: string; category: string;
  byline: string; publishedAt: string; reviewedAt: string; readingMinutes: number;
  intro: string; publicationNote: string;
  sections: Array<{heading: string; paragraphs: string[]; bullets?: string[]}>;
  sources: Array<{label: string; url: string}>;
  evidence: Array<{label: string; url: string}>;
  ctaLabel: string; ctaHref: string;
  downloadHref?: string; downloadLabel?: string;
};
export const researchArticles: ResearchArticle[] = [
  {
    "slug": "ai-search-business-website-audit",
    "title": "Can AI search understand your business? A practical website audit",
    "description": "A reproducible audit of crawl access, company identity and source evidence, using our own website rather than unsupported visibility claims.",
    "category": "AI discoverability",
    "byline": "Freejoy Chimbizi, Founder, Lion Tech Innovations Ltd",
    "reviewedAt": "2026-11-12",
    "intro": "Before we commission another article or business listing, we need to answer a simpler question: can a person or search system establish who we are, what we do and where the evidence is? We applied that question to our own website. The useful result was not a visibility score. It was a short list of things we could verify and one specific identity improvement.",
    "sections": [
      {
        "heading": "Start with three different questions",
        "paragraphs": [
          "Can a crawler access a page? Has a search engine indexed it? Does an answer actually use it? These are separate questions. A successful HTTP response answers only part of the first. It cannot establish that Google has indexed the page or that an AI assistant will recommend the business.",
          "Google’s URL Inspection report distinguishes the indexed version of a page from a live test of whether the current page might be indexable. We use the indexed result to investigate inclusion and the live test to investigate access. Neither is a promise of future traffic. [1]"
        ]
      },
      {
        "heading": "What we checked on our own website",
        "paragraphs": [
          "On 12 November 2026, we inspected the publicly returned HTML at liontechinnovations.co.uk, its robots.txt file and its sitemap index. This was a small, dated technical sample, not a full crawl or a comparison of AI platforms. The checks can be repeated without access to our customer systems.",
          "The homepage returned HTTP 200. Its HTML contained an index,follow robots directive and a canonical URL pointing to the HTTPS homepage. The robots file allowed Googlebot, Bingbot and OAI-SearchBot to access public content while excluding the /api/ and /admin/ paths. The sitemap index referenced seven sitemap files.",
          "The HTML also included an Organization object with our legal name, website, logo, public contact email and Companies House identifier. Its stable identifier was https://liontechinnovations.co.uk/#organization. What it did not include was a sameAs field linking the business to its external identity pages."
        ]
      },
      {
        "heading": "Treat crawler access as a prerequisite, not an achievement",
        "paragraphs": [
          "OpenAI’s crawler documentation identifies OAI-SearchBot as the crawler used for search discovery. Allowing it is a sensible access check, but a robots rule cannot prove that a request has reached the origin. Hosting protections and firewall rules can still affect access. [2]",
          "Our practical approach is to record the response status, relevant headers and actual HTML before changing settings. We then inspect server-side access controls separately where we have permission. Changing a robots file is not a substitute for establishing what the server returned.",
          "Google also says that its AI search features do not require a special AI-specific optimisation method. We therefore prioritise understandable, useful pages and ordinary search fundamentals rather than treating an extra file or a new label as a shortcut. [3]"
        ]
      },
      {
        "heading": "Connect the organisation, not every page mentioning it",
        "paragraphs": [
          "Google describes Organization structured data as a way to help it understand and distinguish a business. The sameAs property can point to pages that unambiguously identify that organisation. It should not become a collection of vaguely related backlinks. [4]",
          "For our implementation, the relevant candidates are our confirmed LinkedIn company profile and official Companies House record. A founder’s personal profile is a different entity. A similarly named company, a draft directory profile or an article that merely mentions us should not be inserted as though it were an equivalent identity.",
          "We keep the legal name, website and company number consistent. We do not add an invented office, client count, award or VAT identifier to make the object look more complete. Structured information should describe the business as it is, not as we hope it will become."
        ]
      },
      {
        "heading": "Publish evidence a reader can inspect",
        "paragraphs": [
          "A useful technical article should show its working. For this audit, the evidence is the returned HTML and crawler files, together with the date and the limits of the sample. For a payment-flow article, it might be a small test programme, documented scenarios and the resulting assertions. Neither needs an invented success story.",
          "We separate three forms of publication. Our website is our primary source. A company directory profile is a self-maintained business reference. An independently commissioned feature or editorial citation involves another publisher’s judgement. Republishing our own thread through a service does not turn it into independent coverage.",
          "The commercial value comes from answering a real question clearly enough that another person can use the answer. We would rather document one reproducible check than publish ten articles which repeat the same unsupported claims."
        ]
      },
      {
        "heading": "Make the next check measurable",
        "paragraphs": [
          "Our audit sheet records the URL, the time checked, the observation, the proposed change and the result after release. Search Console provides a separate indexing record. Referral analytics provide a separate traffic record. Actual enquiries provide a separate commercial record.",
          "For AI-answer testing, we would also retain the exact question, product, date, answer and cited URL. Repeating a sample helps reveal variation; it does not justify a universal ranking claim. Google indexing and an OpenAI crawler allowance are not evidence that a specific answer will cite us.",
          "The immediate improvement from this audit is modest and testable: connect verified identity pages, preserve existing crawl access, and make original evidence easy to reach. Whether that leads to additional relevant references must be measured after publication, not promised before it."
        ]
      }
    ],
    "sources": [
      {
        "label": "Google Search Console: URL Inspection tool",
        "url": "https://support.google.com/webmasters/answer/9012289?hl=en"
      },
      {
        "label": "OpenAI: Overview of OpenAI Crawlers",
        "url": "https://developers.openai.com/api/docs/bots"
      },
      {
        "label": "Google Search Central: AI features and your website",
        "url": "https://developers.google.com/search/docs/appearance/ai-features"
      },
      {
        "label": "Google Search Central: Organization structured data",
        "url": "https://developers.google.com/search/docs/appearance/structured-data/organization"
      }
    ],
    "evidence": [
      {
        "label": "Public audit observations (JSON)",
        "url": "/research/evidence/public-site-audit-2026-11-12.json"
      }
    ],
    "ctaLabel": "Read our evidence standards",
    "ctaHref": "/methodology",
    "publicationNote": "Publication update, 12 November 2026: this release adds our verified Companies House and LinkedIn company links to the organisation markup. The downloadable audit preserves the pre-change observations.",
    "publishedAt": "2026-11-12",
    "path": "/research/ai-search-business-website-audit",
    "readingMinutes": 4
  },
  {
    "slug": "payment-fulfilment-eight-test-checklist",
    "title": "A successful checkout is not a fulfilled order: eight tests worth running",
    "description": "Eight reproducible local tests for duplicate events, delayed payment and transactional fulfilment, with clear limits and links to Stripe’s guidance.",
    "category": "Payment-flow reliability",
    "byline": "Freejoy Chimbizi, Founder, Lion Tech Innovations Ltd",
    "reviewedAt": "2026-11-12",
    "intro": "A customer can pay successfully while the application fails to grant access, record the order or start delivery. The payment screen is one part of the journey. We built a small, reproducible model to examine the hand-off between a server event and a fulfilment instruction. It uses synthetic records, not customer transactions.",
    "sections": [
      {
        "heading": "Do not make the customer’s browser the only trigger",
        "paragraphs": [
          "Stripe’s integration guidance recommends handling payment events on the server rather than relying only on a customer returning to a landing page. It also distinguishes completed Checkout sessions from delayed payment success and failure events. [1]",
          "For a business owner, the practical question is straightforward: what happens after payment if the browser closes? A confirmation page can explain the outcome to the customer, but the application still needs a reliable way to establish the payment state and perform the agreed next action."
        ]
      },
      {
        "heading": "Define the claim before writing the test",
        "paragraphs": [
          "Our experiment models a single purchase associated with one checkout session. It records three things in SQLite: processed event identifiers, the order state and an outbox instruction to grant access. The outbox is a durable record of intended work; it does not send an email or activate a real account.",
          "The core rule is that one paid session can produce no more than one fulfilment instruction. We use a unique key on the session and a database transaction covering the event record, state change and instruction. A failed transaction rolls all three back together.",
          "This is deliberately narrower than a production payment integration. It assumes that payment status has already been obtained from a trusted server-side source. It does not verify signatures, contact Stripe, charge a card or prove delivery by an external system."
        ]
      },
      {
        "heading": "The eight scenarios and observed results",
        "paragraphs": [
          "We ran the included Python test programme on 12 November 2026. All eight assertions passed in the local model. The output includes each scenario’s processed-event count, final order state and fulfilment-instruction count. These are results from this particular implementation, not industry performance statistics."
        ],
        "bullets": [
          "A paid server event with no browser return produced one fulfilment instruction.",
          "The same event delivered twice produced one processed-event record and one instruction.",
          "Two different paid events for the same session produced two event records but only one instruction.",
          "An unpaid completion followed by a paid confirmation produced no instruction before payment and one afterwards.",
          "An unpaid completion without a later payment produced no fulfilment instruction.",
          "A late failed event did not overwrite an already paid state or create another instruction.",
          "An injected failure before commit left no partial records; retrying produced one complete result.",
          "Eight concurrent deliveries for the same session produced eight event records and one instruction."
        ]
      },
      {
        "heading": "Why duplicate-event checks are not the whole design",
        "paragraphs": [
          "Stripe documents possible duplicate deliveries and does not guarantee event ordering. Its guidance also covers verifying webhook signatures and responding promptly to accepted deliveries. Those are production integration requirements, not features established by our simulation. [2]",
          "In our model, deduplicating only the event identifier would not protect the business action when two distinct events refer to the same purchase. That is why the third scenario checks the session-level rule separately. The seventh checks whether a crash can leave an event marked as handled without the intended work being recorded.",
          "The concurrent scenario adds another useful distinction. A sequential test can pass even when simultaneous workers would both create an instruction. Our test uses separate database connections and transaction serialisation. It demonstrates the behaviour of this local SQLite model, not the scaling characteristics of a hosted database."
        ]
      },
      {
        "heading": "One instruction is not the same as guaranteed delivery",
        "paragraphs": [
          "A worker can read an outbox instruction, call an email service and crash before recording success. Retrying that instruction may repeat the external action unless the receiving system or application also provides suitable idempotency. The unique outbox row is therefore not a claim of exactly-once delivery.",
          "Our paid-state rule is similarly limited. It prevents a stale failure from undoing payment in the model. It does not define refund, dispute, cancellation or subscription behaviour. Those need separate events, state transitions and tests. A later refund must not be silently ignored because a simplified model once marked the order paid.",
          "The right production design also needs reconciliation: an authorised process that compares payment-provider records with application orders and unresolved fulfilment work. Alerts should lead to a named owner and a recoverable action, not just accumulate in a log."
        ]
      },
      {
        "heading": "Use the model as a review aid, then test the real integration",
        "paragraphs": [
          "Stripe’s automated-testing guidance recognises simulated responses as a way to test application behaviour and error recovery. Our downloadable programme follows that limited approach and needs only Python’s standard library. It makes no network calls. [3]",
          "Before release, run the relevant scenarios against the actual integration in its test environment. Verify the real signature path, configured endpoints, trusted payment checks, database constraints, retry handling and delivery worker. Keep test and live credentials separate and avoid placing customer data in public evidence.",
          "For a business buying software, the useful acceptance question is not simply “does checkout work?” It is “can you show what happens when the same event arrives twice, payment is delayed, or the application fails halfway through?” A small evidence pack can make that conversation considerably more precise."
        ]
      }
    ],
    "sources": [
      {
        "label": "Stripe: Payments for existing customers, post-payment events",
        "url": "https://docs.stripe.com/payments/existing-customers?platform=web&ui=stripe-hosted"
      },
      {
        "label": "Stripe: Receive events in your webhook endpoint",
        "url": "https://docs.stripe.com/webhooks"
      },
      {
        "label": "Stripe: Automated testing",
        "url": "https://docs.stripe.com/automated-testing"
      }
    ],
    "evidence": [
      {
        "label": "Runnable Python simulation",
        "url": "/research/evidence/payment_flow_simulation.py"
      },
      {
        "label": "Recorded test results (JSON)",
        "url": "/research/evidence/payment_simulation_results.json"
      }
    ],
    "ctaLabel": "Discuss a payment-flow repair",
    "ctaHref": "/dev-fix",
    "publicationNote": "These results describe a local Python/SQLite simulation using synthetic records. They do not certify a live Stripe integration or establish exactly-once external delivery.",
    "publishedAt": "2026-11-12",
    "path": "/research/payment-fulfilment-eight-test-checklist",
    "readingMinutes": 4
  },
  {
    "slug": "10-minute-website-leak-check",
    "path": "/research/10-minute-website-leak-check",
    "title": "The 10-minute website leak check: are enquiries slipping through?",
    "description": "Free 10-minute checklist for UK small businesses: test contact forms, booking links, mobile buttons and checkout hand-offs before customers find the faults.",
    "category": "Website enquiries & conversion",
    "byline": "Freejoy Chimbizi, Founder, Lion Tech Innovations Ltd",
    "publishedAt": "2026-11-15",
    "reviewedAt": "2026-11-15",
    "readingMinutes": 5,
    "intro": "Your business website might look perfectly fine while its most important customer actions are failing. A contact form can say 'Sent' without delivering the email. A booking button can lead nowhere. A checkout can stop before an order is completed. I created this free ten-minute check to help business owners spot those problems early. You do not need to be a developer, and you do not need to share customer data.",
    "publicationNote": "This is a ten-minute first-pass check, not a full security, accessibility or payment audit. The examples describe possible faults, not verified losses at any particular business. Use authorised test data and avoid placing real orders or changing live systems while following the guide.",
    "downloadHref": "/downloads/10-minute-website-leak-check.pdf",
    "downloadLabel": "Download the free 10-minute checklist (PDF)",
    "sections": [
      {
        "heading": "00:00–01:00 | Start with the customer journey",
        "paragraphs": [
          "Open your website in a private browsing window on a phone. Ask one question: if I were a new customer, could I contact, book or buy from this business without getting stuck?",
          "Write down the three actions that matter most to your business: for example, send an enquiry, book a slot and complete an online purchase. This is the route you will test. No shopping basket? Replace the checkout test with your most important quote, phone or WhatsApp link."
        ],
        "bullets": [
          "Use a private window so cached logins do not hide problems.",
          "Keep a note of the page address and the time you tested.",
          "Use invented details in any test enquiry."
        ]
      },
      {
        "heading": "01:00–03:00 | Does your contact form actually deliver?",
        "paragraphs": [
          "Fill in your own contact form with a clearly labelled test message, such as 'TEST – Website check – no reply required'. Submit it and verify the message reaches the inbox your team monitors. Do not stop when the screen says 'Message sent'.",
          "If nothing arrives, check the spam folder, any CRM or lead inbox, the configured recipient address and delivery logs. A site owner or developer can also review SPF and DKIM email authentication if the sending service uses your business domain. Google's sender guidance explains why authentication and correct configuration matter. [1]"
        ],
        "bullets": [
          "PASS: The test appears in the expected inbox or lead queue.",
          "INVESTIGATE: The form says sent but nothing arrives, or delivery is delayed.",
          "NOT APPLICABLE: Your site has no enquiry form; test its primary contact method instead."
        ]
      },
      {
        "heading": "03:00–05:00 | Try the mobile buttons and links",
        "paragraphs": [
          "Switch your phone from Wi-Fi to mobile data, load the homepage, and tap the same buttons your customers use: 'Get a quote', 'Call', 'Book now', 'Contact us' or 'WhatsApp'. Check that each one opens the right destination.",
          "A button that only looks clickable is not enough. A working link should load an appropriate page, phone dialler or messaging conversation with the correct recipient. Check the next step too: can you actually proceed?"
        ],
        "bullets": [
          "PASS: The main action opens the correct destination on mobile.",
          "INVESTIGATE: You find a 404 error, the wrong number, an outdated page or a form that cannot be used on a phone.",
          "Capture the broken link or a screenshot; it will help whoever fixes it."
        ]
      },
      {
        "heading": "05:00–07:00 | Test booking from a customer's view",
        "paragraphs": [
          "Open the booking link from your website or social profile. Confirm the service and available times are visible and the booking journey can reach a confirmation stage.",
          "Avoid reserving a real slot just to complete the test unless you control the diary and can cancel the booking immediately. If you operate a separate booking test environment, use it. Check that the customer would receive the correct confirmation and that the booking appears in the right calendar."
        ],
        "bullets": [
          "PASS: Customers can reach valid availability and the intended confirmation flow.",
          "INVESTIGATE: The link is broken, the calendar is unavailable, or the confirmation goes to the wrong system.",
          "No online bookings? Use this time to test your most important callback or quotation request route."
        ]
      },
      {
        "heading": "07:00–08:30 | Check the checkout hand-off safely",
        "paragraphs": [
          "If you sell online, add a normal product to the basket and follow the checkout steps until payment. Verify that prices, totals, delivery charges and the route to payment make sense. Stop before making a real charge.",
          "For a full payment-success test, ask your developer or payment provider to use a dedicated test environment and test cards. Stripe's documentation explains how to simulate payments safely rather than using genuine card details in test mode. [2]",
          "If a buyer can pay but the order is not recorded or fulfilled, that is a separate problem. Our payment and fulfilment guide covers more comprehensive checks. [3]"
        ],
        "bullets": [
          "PASS: The testable basket and checkout stages behave as expected.",
          "INVESTIGATE: Totals change unexpectedly, checkout fails, or the payment link is missing.",
          "No online payments? Test the quote, enquiry or WhatsApp hand-off your business actually uses."
        ]
      },
      {
        "heading": "08:30–09:30 | Record the result, not a guess",
        "paragraphs": [
          "Mark each route as PASS, INVESTIGATE or NOT APPLICABLE. Note the exact page, device, what you expected to happen and what actually happened. Record a timestamp or screenshot if you need to pass the issue to a developer.",
          "A ten-minute screen can reveal a problem; it cannot tell you how much revenue was lost. Avoid putting an invented financial value against a broken form or link."
        ],
        "bullets": [
          "Contact form: PASS / INVESTIGATE / NOT APPLICABLE",
          "Main mobile button: PASS / INVESTIGATE / NOT APPLICABLE",
          "Booking or quote request: PASS / INVESTIGATE / NOT APPLICABLE",
          "Checkout or payment hand-off: PASS / INVESTIGATE / NOT APPLICABLE"
        ]
      },
      {
        "heading": "09:30–10:00 | Decide what needs fixing first",
        "paragraphs": [
          "Put any broken customer-facing action at the top of your fix list. If the booking page or contact form is not working, customers may have no reliable way to reach you. Assign an owner, agree what 'fixed' means, and retest the exact same journey after the change.",
          "If everything passes, make this a short recurring check after website updates and when a campaign or advert starts sending traffic to the page. A passing ten-minute screen is useful reassurance, not a guarantee that every system is working."
        ],
        "bullets": [
          "Priority 1: A route is completely broken or enquiry delivery is unverified.",
          "Priority 2: A working route sends customers to the wrong place or creates confusion.",
          "Priority 3: Friction that does not stop a customer, but should be improved."
        ]
      },
      {
        "heading": "If you find a leak, here is our practical next step",
        "paragraphs": [
          "At Lion Tech Innovations Ltd, we help UK small businesses investigate broken contact forms, booking links, checkout and payment hand-offs, and website problems. Our Dev Fix Desk focuses on identifying the fault, agreeing the repair and testing the corrected journey.",
          "Download the free worksheet, run it on your own website and keep a record of what you find. If a specific problem needs a developer, use the Dev Fix Desk link below. No pressure and no exaggerated loss estimates."
        ]
      }
    ],
    "sources": [
      {
        "label": "Google Gmail: email sender guidelines and authentication",
        "url": "https://support.google.com/mail/answer/81126?hl=en-GB"
      },
      {
        "label": "Stripe: testing payments and payment methods",
        "url": "https://docs.stripe.com/testing"
      },
      {
        "label": "LionTech: eight payment-to-fulfilment checks",
        "url": "https://liontechinnovations.co.uk/research/payment-fulfilment-eight-test-checklist"
      }
    ],
    "evidence": [
      {
        "label": "Download the free 10-minute website leak check (PDF)",
        "url": "/downloads/10-minute-website-leak-check.pdf"
      }
    ],
    "ctaLabel": "Need a website issue fixed? Request a Dev Fix",
    "ctaHref": "/dev-fix"
  }
];
export const researchArticleByPath = new Map(researchArticles.map(article => [article.path, article]));
export const researchRoutes = ['/research', ...researchArticles.map(article => article.path)];
export const researchPublishedAt = '2026-11-15';
export const researchHubSeo: SeoConfig = {
  title: 'Research & Practical Guides | LionTech Innovations',
  description: 'Original technical research, reproducible tests and practical guides on AI discoverability and reliable business software from Lion Tech Innovations Ltd.',
  path: '/research',
  schema: [organizationSchema, {'@context':'https://schema.org','@type':'CollectionPage',
    '@id': `${company.website}/research#webpage`, url: `${company.website}/research`,
    name: 'LionTech Research & Practical Guides', publisher: {'@id': organizationSchema['@id']},
    mainEntity: {'@type':'ItemList', itemListElement: researchArticles.map((article,index) => ({
      '@type':'ListItem',position:index+1,name:article.title,url:company.website+article.path,
    }))}}, breadcrumbSchema([{name:'Home',path:'/'},{name:'Research',path:'/research'}])],
};
export function createResearchSeo(article: ResearchArticle): SeoConfig {
  return {
    title: `${article.title} | LionTech`, description: article.description, path: article.path, type: 'article',
    schema: [organizationSchema, {
      '@context':'https://schema.org','@type':'Article','@id':`${company.website}${article.path}#article`,
      headline:article.title,description:article.description,url:company.website+article.path,
      mainEntityOfPage:company.website+article.path,inLanguage:'en-GB',articleSection:article.category,
      datePublished:article.publishedAt,dateModified:article.reviewedAt,
      author:{'@type':'Person',name:'Freejoy Chimbizi',url:company.website+'/about',worksFor:{'@id':organizationSchema['@id']}},
      publisher:{'@id':organizationSchema['@id']},image:company.website+company.ogImage,
      citation:article.sources.map(source=>source.url),
    },breadcrumbSchema([{name:'Home',path:'/'},{name:'Research',path:'/research'},{name:article.title,path:article.path}])],
  };
}
export const researchSeo: Record<string, SeoConfig> = {
  '/research': researchHubSeo,
  ...Object.fromEntries(researchArticles.map(article => [article.path, createResearchSeo(article)])),
};

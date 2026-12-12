import Link from 'next/link';
import PageShell from '../../components/PageShell';
import FaqList from '../../components/FaqList';
import CtaBand from '../../components/CtaBand';
import FeedValidator from '../../components/FeedValidator';
import { faqPageLd } from '../../lib/seo';
import { APK_MB, pageMetadata, pageUrl, SITE } from '../../lib/site';

const PATH = '/tools/rss-validator/';
const PAGE_URL = pageUrl(PATH);
const TITLE = 'RSS Validator: Check Any Feed for Errors Online (2027)';
const DESCRIPTION =
  'Free online RSS validator: paste any RSS, Atom, or RDF feed URL and check it in your browser — XML well-formedness, required channel elements, item structure, and pubDate formats.';

const CRUMBS = [
  { name: 'Home', url: '/' },
  { name: 'Tools', url: '/tools/find-feed/' },
  { name: 'RSS validator', url: PATH },
];

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'rss validator',
    'rss validator online',
    'feed validator rss',
    'xml feed validator',
    'rss xml validator',
    'validate rss feed',
    'podcast rss validator',
    'rss feed checker',
  ],
  type: 'article',
});

const FAQS = [
  {
    q: 'How do I validate an RSS feed?',
    a: 'Paste the feed URL above and the validator fetches it, parses the XML, and reports each check: well-formedness, required channel elements, item structure, and date formats. Everything runs in your browser.',
  },
  {
    q: 'Why is my RSS feed invalid?',
    a: 'The most common causes are an unescaped ampersand or angle bracket (use &amp;, &lt;, &gt;), a missing channel title, link, or description, items with neither a title nor a description, and pubDate values that are not RFC 822 dates.',
  },
  {
    q: 'Does a podcast feed have to be valid RSS?',
    a: 'Yes. Podcast directories require well-formed RSS with enclosures, and many parse failures trace back to invalid pubDate formats or missing item titles. The validator flags enclosure and iTunes-tag feeds automatically.',
  },
  {
    q: 'The validator could not fetch my feed — is it broken?',
    a: 'Not necessarily. Fetching goes through public CORS proxies, and some servers block them. If fetching fails, open the feed URL in your browser: if the XML shows there, the feed itself is fine.',
  },
  {
    q: 'Does this validator send my feed anywhere?',
    a: 'The feed text passes through public CORS proxies to reach your browser, then every check runs locally in JavaScript. Nothing is stored, and there is no account.',
  },
];

const ERRORS = [
  {
    error: 'Not well-formed XML',
    meaning: 'A raw & or < inside text, an unclosed tag, or mismatched quotes.',
    fix: 'Escape specials as &amp;, &lt;, &gt; in titles and descriptions; check every tag closes.',
  },
  {
    error: 'Missing channel title, link, or description',
    meaning: 'The RSS 2.0 spec requires all three on the channel.',
    fix: 'Add the missing element directly inside <channel>.',
  },
  {
    error: 'pubDate not RFC 822',
    meaning: 'Dates like 2026-12-13 or 13/12/2026 do not parse.',
    fix: 'Use RFC 822: Mon, 13 Dec 2026 09:00:00 GMT.',
  },
  {
    error: 'Item without title or description',
    meaning: 'The spec requires at least one of the two per item.',
    fix: 'Add a <title> (or a <description>) to every <item>.',
  },
  {
    error: 'No <rss>, <feed>, or <rdf:RDF> root',
    meaning: 'The URL returned an HTML page, not a feed — often a 404 or a login page.',
    fix: 'Find the real feed URL with the feed finder tool, then validate that.',
  },
];

export default function RssValidatorPage() {
  return (
    <PageShell crumbs={CRUMBS} data={[faqPageLd(FAQS, PAGE_URL)]} mainClass="sources-page">
      <section className="page-hero">
        <h1>RSS Validator</h1>
        <p className="page-lede">
          Paste any RSS, Atom, or RDF feed URL and check it for errors in your browser: XML
          well-formedness, the required channel elements, item structure, and date formats. Free,
          no signup, nothing stored.
        </p>
      </section>

      <section className="page-section" aria-labelledby="tool-title">
        <h2 id="tool-title">Validate a feed</h2>
        <FeedValidator />
        <p className="note" style={{ marginTop: '1.5rem' }}>
          Don&rsquo;t have a feed URL yet? The{' '}
          <Link href="/tools/find-feed/" className="text-link">RSS feed finder</Link> locates the
          feed for any site first, and the{' '}
          <Link href="/tools/rss-generator/" className="text-link">RSS generator guide</Link> covers
          sites that publish none.
        </p>
      </section>

      <section className="page-section" aria-labelledby="checks-title">
        <h2 id="checks-title">What the validator checks</h2>
        <div className="panel-grid">
          <article className="panel">
            <span className="panel-icon" aria-hidden="true" style={{ fontWeight: 700 }}>1</span>
            <h3>Well-formed XML</h3>
            <p>
              The document must parse without errors. Unescaped ampersands and angle brackets are
              the number-one feed killer.
            </p>
          </article>
          <article className="panel">
            <span className="panel-icon" aria-hidden="true" style={{ fontWeight: 700 }}>2</span>
            <h3>Required elements</h3>
            <p>
              RSS channels need title, link, and description; Atom feeds need title, id, and
              updated. Missing ones fail validation.
            </p>
          </article>
          <article className="panel">
            <span className="panel-icon" aria-hidden="true" style={{ fontWeight: 700 }}>3</span>
            <h3>Item structure</h3>
            <p>
              Every item needs a title or a description, a link is strongly recommended, and
              pubDate values must be RFC 822 dates.
            </p>
          </article>
          <article className="panel">
            <span className="panel-icon" aria-hidden="true" style={{ fontWeight: 700 }}>4</span>
            <h3>Podcast detection</h3>
            <p>
              Enclosures and iTunes tags are flagged, because podcast directories reject feeds that
              fail even one RSS requirement.
            </p>
          </article>
        </div>
      </section>

      <section className="page-section" aria-labelledby="errors-title">
        <h2 id="errors-title">Common RSS validation errors and how to fix them</h2>
        <div className="table-wrap">
          <table className="data-table" aria-label="Common RSS validation errors">
            <thead>
              <tr>
                <th scope="col">Error</th>
                <th scope="col">Meaning</th>
                <th scope="col">Fix</th>
              </tr>
            </thead>
            <tbody>
              {ERRORS.map((row) => (
                <tr key={row.error}>
                  <td><strong>{row.error}</strong></td>
                  <td>{row.meaning}</td>
                  <td>{row.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="page-section" aria-labelledby="related-title">
        <h2 id="related-title">Related tools and guides</h2>
        <div className="panel-grid">
          <article className="panel">
            <h3><Link href="/tools/find-feed/" className="text-link">RSS feed finder</Link></h3>
            <p>Locate the feed URL for any site — the step before validating.</p>
          </article>
          <article className="panel">
            <h3><Link href="/tools/rss-generator/" className="text-link">RSS generator</Link></h3>
            <p>Feed URL patterns for 25 platforms, bridge routes, and the minimal XML template.</p>
          </article>
          <article className="panel">
            <h3><Link href="/what-is-rss/" className="text-link">What is RSS?</Link></h3>
            <p>What each element in the feed means, in plain language.</p>
          </article>
        </div>
      </section>

      <section className="page-section page-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Frequently asked questions</h2>
        <FaqList items={FAQS} openFirst />
      </section>

      <CtaBand
        title="Read validated feeds without the errors that matter"
        primary={{ label: 'Download Curated Feeds APK', href: SITE.app.uptodown }}
        secondary={{ label: 'Find a site’s feed', href: '/tools/find-feed/' }}
      >
        Version {SITE.app.version}, about {APK_MB} MB. Paste any valid feed URL and read it free on
        Android — offline, no account, no ads.
      </CtaBand>
    </PageShell>
  );
}

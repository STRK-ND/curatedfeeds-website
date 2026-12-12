import Link from 'next/link';
import PageShell from '../components/PageShell';
import FaqList from '../components/FaqList';
import CtaBand from '../components/CtaBand';
import { faqPageLd } from '../lib/seo';
import { APK_MB, pageMetadata, pageUrl, SITE } from '../lib/site';

const PATH = '/what-is-rss/';
const PAGE_URL = pageUrl(PATH);
const TITLE = 'What Is RSS? RSS Meaning, Atom Feeds & How RSS Works (2027)';
const DESCRIPTION =
  'RSS means Really Simple Syndication: a plain XML file a website publishes so any reader can follow it without accounts, algorithms, or ads. How RSS works in 2027.';

const CRUMBS = [
  { name: 'Home', url: '/' },
  { name: 'What is RSS?', url: PATH },
];

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'rss meaning',
    'what is rss',
    'what is an rss feed',
    'rss feed meaning',
    'really simple syndication',
    'rss vs atom',
    'how does rss work',
    'rss feed example',
  ],
  type: 'article',
});

const FAQS = [
  {
    q: 'What does RSS stand for?',
    a: 'Really Simple Syndication. An RSS feed is a plain XML file a website publishes that lists its newest posts, episodes, or videos so any reader can follow it.',
  },
  {
    q: 'Is RSS still used in 2027?',
    a: 'Yes — more than ever under the surface. Podcasts run on it entirely, newsletters publish it, and every major platform from YouTube to Reddit still exposes one.',
  },
  {
    q: 'What is the difference between RSS and Atom?',
    a: 'Both are syndication formats with the same job. Atom is a newer IETF standard with stricter rules; most readers, including Curated Feeds, accept both interchangeably.',
  },
  {
    q: "How do I find a website's RSS feed URL?",
    a: 'Try /feed/, /rss, or /atom.xml on the site, or inspect the page source for link rel="alternate" tags. Our free feed finder tool checks all of them automatically.',
  },
  {
    q: 'Does RSS cost money?',
    a: 'No. Feeds are published free by the sites themselves, and readers like Curated Feeds are free too — no accounts, no subscriptions, no ads.',
  },
  {
    q: 'What does the .rss suffix on a URL do?',
    a: 'It asks the site for its feed version of a page. Reddit made it popular: https://www.reddit.com/r/technology/.rss returns that subreddit as a feed.',
  },
  {
    q: 'Is RSS the same as XML?',
    a: 'Every RSS feed is an XML file — RSS is a dialect of XML, so there is nothing to convert. Open the feed URL in a browser to view or save the XML directly.',
  },
];

const EXAMPLES = [
  { site: 'YouTube channel', pattern: 'https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID', guide: 'youtube' },
  { site: 'Reddit subreddit', pattern: 'https://www.reddit.com/r/[subreddit]/.rss', guide: 'reddit' },
  { site: 'Blogger / Blogspot', pattern: 'https://[subdomain].blogspot.com/feeds/posts/default', guide: 'blogger' },
  { site: 'Substack', pattern: 'https://[name].substack.com/feed', guide: 'substack' },
  { site: 'WordPress', pattern: 'https://[site]/feed/', guide: 'wordpress' },
  { site: 'Shopify blog', pattern: 'https://[store]/blogs/news.atom', guide: 'shopify' },
  { site: 'GitHub releases', pattern: 'https://github.com/[org]/[repo]/releases.atom', guide: 'github' },
];

const STARTERS = [
  { name: 'Platform feed guides', url: '/tools/find-feed/', blurb: 'Step-by-step feed URLs for 24 platforms, from YouTube and Reddit to Pinterest.' },
  { name: 'Publication directory', url: '/directory/', blurb: 'Verified feed URLs for 52 leading publications — BBC, Reuters, The Verge, and more.' },
  { name: 'Curated topic feeds', url: '/sources/', blurb: 'Twelve topic hubs: cybersecurity, crypto, science, startups, and beyond.' },
  { name: 'Best RSS readers', url: '/best/rss-readers/', blurb: 'Compare the seven best RSS readers and aggregators of 2027, side by side.' },
  { name: 'OPML bundles', url: '/opml/', blurb: 'Download curated feed collections and import them into any reader in one click.' },
  { name: 'RSS validator', url: '/tools/rss-validator/', blurb: 'Check any feed URL for XML errors, missing elements, and bad dates — free, in your browser.' },
  { name: 'RSS generator', url: '/tools/rss-generator/', blurb: 'Feed URL patterns for 25 platforms, bridge routes, and the minimal XML template.' },
];

export default function WhatIsRssPage() {
  return (
    <PageShell crumbs={CRUMBS} data={[faqPageLd(FAQS, PAGE_URL)]} mainClass="sources-page">
      <section className="page-hero">
        <h1>What Is RSS?</h1>
        <p className="page-lede">
          RSS — Really Simple Syndication — is a plain XML file a website publishes so any reader can
          follow it. No accounts, no algorithms, no ads: when a site you like publishes something new,
          it appears in your reader automatically.
        </p>
      </section>

      <section className="page-section" aria-labelledby="meaning-title">
        <h2 id="meaning-title">RSS meaning, in one paragraph</h2>
        <p>
          RSS stands for <strong>Really Simple Syndication</strong>. A site that supports it publishes
          a small XML file — usually at <code>/feed/</code>, <code>/rss</code>, or{' '}
          <code>/atom.xml</code> — listing its latest content: title, link, publish date, and a
          summary for each item. A feed reader subscribes to that URL, polls it every so often, and
          shows you everything new in one place. Instead of visiting ten sites or scrolling an
          algorithmic timeline, you open one app and read what you chose to follow.
        </p>
        <p>
          The format first shipped in 1999, and the &ldquo;simple&rdquo; in its name is the point:
          it is just text, it costs publishers nothing to serve, and it works everywhere — phones,
          desktops, e-readers, even your inbox.
        </p>
      </section>

      <section className="page-section" aria-labelledby="how-it-works-title">
        <h2 id="how-it-works-title">How an RSS feed works</h2>
        <div className="panel-grid">
          <article className="panel">
            <span className="panel-icon" aria-hidden="true" style={{ fontWeight: 700 }}>1</span>
            <h3>A site publishes a feed</h3>
            <p>
              The server serves an XML file — often <code>feed.xml</code> or <code>index.xml</code> —
              and advertises it in the page markup with a <code>link rel=&quot;alternate&quot;</code> tag.
            </p>
          </article>
          <article className="panel">
            <span className="panel-icon" aria-hidden="true" style={{ fontWeight: 700 }}>2</span>
            <h3>Your reader subscribes</h3>
            <p>
              You paste the feed URL into a reader once. The reader checks it on a schedule and
              remembers what you have already seen.
            </p>
          </article>
          <article className="panel">
            <span className="panel-icon" aria-hidden="true" style={{ fontWeight: 700 }}>3</span>
            <h3>New items arrive</h3>
            <p>
              Each new entry appears with its title, link, date, and summary — ordered by publish
              time, never reshuffled by an algorithm.
            </p>
          </article>
        </div>
        <p>
          A feed entry is deliberately minimal. This is the shape of every item in every feed:
        </p>
        <div className="table-wrap">
          <table className="data-table" aria-label="Anatomy of an RSS item">
            <tbody>
              <tr><th scope="row">&lt;title&gt;</th><td>The post, episode, or video title</td></tr>
              <tr><th scope="row">&lt;link&gt;</th><td>The URL of the item on the publisher&rsquo;s site</td></tr>
              <tr><th scope="row">&lt;pubDate&gt;</th><td>When it was published</td></tr>
              <tr><th scope="row">&lt;description&gt;</th><td>A summary — or the full text, on well-behaved feeds</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="page-section" aria-labelledby="examples-title">
        <h2 id="examples-title">Example feed URLs you can try right now</h2>
        <p>
          These patterns are live today. Paste any of them into a reader — or open our step-by-step
          guide for each platform.
        </p>
        <div className="table-wrap">
          <table className="data-table" aria-label="Example RSS feed URL patterns">
            <thead>
              <tr>
                <th scope="col">Site type</th>
                <th scope="col">Feed URL pattern</th>
                <th scope="col">Guide</th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLES.map((ex) => (
                <tr key={ex.site}>
                  <td>{ex.site}</td>
                  <td><code>{ex.pattern}</code></td>
                  <td>
                    <Link href={`/tools/find-feed/${ex.guide}/`} className="text-link">
                      How to get it
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="page-section" aria-labelledby="vs-atom-title">
        <h2 id="vs-atom-title">RSS vs Atom</h2>
        <p>
          Atom is the sibling format: same job, newer IETF standard, stricter rules about dates and
          IDs. The names show up in feed addresses as <code>rss</code> or <code>atom.xml</code>, but
          every modern reader — including Curated Feeds — handles both, so the difference never
          matters in practice. When someone says &ldquo;the site&rsquo;s feed&rdquo;, they mean RSS,
          Atom, or both.
        </p>
      </section>

      <section className="page-section" aria-labelledby="xml-title">
        <h2 id="xml-title">RSS to XML: viewing and saving a feed</h2>
        <p>
          RSS <em>is</em> XML — every RSS feed is an XML document, so there is nothing to convert.
          To view one, open the feed URL in a browser (most render it as text or offer to download
          it), or save it with a <code>.xml</code> extension and open it in any text editor. To
          create XML from scratch, the{' '}
          <Link href="/tools/rss-generator/" className="text-link">RSS generator guide</Link> has
          a minimal template you can host at <code>/feed.xml</code>.
        </p>
      </section>

      <section className="page-section" aria-labelledby="starters-title">
        <h2 id="starters-title">Start reading in 2027</h2>
        <div className="panel-grid">
          {STARTERS.map((s) => (
            <article key={s.url} className="panel">
              <h3>
                <Link href={s.url} className="text-link">{s.name}</Link>
              </h3>
              <p>{s.blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section page-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Frequently asked questions</h2>
        <FaqList items={FAQS} openFirst />
      </section>

      <CtaBand
        title="Follow any site without algorithms"
        primary={{ label: 'Download Curated Feeds APK', href: SITE.app.uptodown }}
        secondary={{ label: 'Find a site’s feed', href: '/tools/find-feed/' }}
      >
        Version {SITE.app.version}, about {APK_MB} MB. Paste any feed URL and read it as tactile,
        offline cards on Android — no account, no ads, no tracking.
      </CtaBand>
    </PageShell>
  );
}

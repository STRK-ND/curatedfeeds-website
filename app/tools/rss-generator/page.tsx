import Link from 'next/link';
import PageShell from '../../components/PageShell';
import FaqList from '../../components/FaqList';
import CtaBand from '../../components/CtaBand';
import { faqPageLd } from '../../lib/seo';
import { APK_MB, pageMetadata, pageUrl, SITE } from '../../lib/site';
import { PUBLICATIONS } from '../../lib/data/publications';

const PATH = '/tools/rss-generator/';
const PAGE_URL = pageUrl(PATH);
const TITLE = 'RSS Feed Generator: Create a Feed for Any Site (2027)';
const DESCRIPTION =
  'Free RSS feed generator routes for 2027: find any site’s native feed, use platform URL patterns, bridge pages without feeds, or write the XML yourself. No signup.';

const CRUMBS = [
  { name: 'Home', url: '/' },
  { name: 'Tools', url: '/tools/find-feed/' },
  { name: 'RSS generator', url: PATH },
];

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'rss feed generator',
    'rss url generator',
    'rss link generator',
    'rss code generator',
    'rss feed builder',
    'rss creator',
    'rss generator online',
    'free rss feed generator',
    'url to rss feed generator',
    'rss builder',
  ],
  type: 'article',
});

const FAQS = [
  {
    q: 'What is the best free RSS feed generator?',
    a: 'For sites that already publish a feed, our feed finder tool is instant and free. For sites without a feed, RSS-Bridge generates one from the public page. Writing the XML yourself is free forever.',
  },
  {
    q: 'How do I generate an RSS feed for any website?',
    a: 'Try /feed/, /rss, and /atom.xml on the domain first — the feed finder automates exactly that. If nothing turns up, use a platform URL pattern or an RSS-Bridge instance.',
  },
  {
    q: 'What is an RSS URL generator?',
    a: 'A tool that assembles a feed URL from platform-specific patterns — a YouTube channel ID, a subreddit name, a Telegram handle. Our platform guides list the pattern for 25 platforms.',
  },
  {
    q: 'Can I generate an RSS feed from a website that has none?',
    a: 'Yes. RSS-Bridge reads a public page and serves it as a standard RSS feed. The official demo works for trying it; self-host an instance for daily reading.',
  },
  {
    q: 'How do I create an RSS feed from scratch?',
    a: 'Write the minimal RSS XML below, host it at /feed.xml or /rss.xml on your domain, and advertise it in your page markup with a link rel="alternate" tag so readers can autodiscover it.',
  },
];

const GENERATORS = [
  { source: 'Any Google News search', url: 'news.google.com/rss/search?q=[query]', guide: 'google-news' },
  { source: 'YouTube channel', url: 'youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID', guide: 'youtube' },
  { source: 'Reddit subreddit', url: 'reddit.com/r/[subreddit]/.rss', guide: 'reddit' },
  { source: 'Pinterest profile', url: 'pinterest.com/[username]/feed.rss', guide: 'pinterest' },
  { source: 'Telegram channel', url: 'rsshub.app/telegram/channel/[name]', guide: 'telegram' },
  { source: 'WordPress site', url: '[site]/feed/', guide: 'wordpress' },
  { source: 'Blogger blog', url: '[subdomain].blogspot.com/feeds/posts/default', guide: 'blogger' },
  { source: 'Substack', url: '[name].substack.com/feed', guide: 'substack' },
];

const RSS_XML = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>My Site</title>
    <link>https://example.com</link>
    <description>Latest updates</description>
    <item>
      <title>First post</title>
      <link>https://example.com/first-post</link>
      <pubDate>Mon, 13 Dec 2026 09:00:00 GMT</pubDate>
      <description>A short summary of the post.</description>
    </item>
  </channel>
</rss>`;

export default function RssGeneratorPage() {
  return (
    <PageShell crumbs={CRUMBS} data={[faqPageLd(FAQS, PAGE_URL)]} mainClass="sources-page">
      <section className="page-hero">
        <h1>RSS Feed Generator</h1>
        <p className="page-lede">
          Three honest ways to get a feed for any site in 2027: find the one it already publishes,
          assemble the URL from a platform&rsquo;s native pattern, or generate one from a page that
          has none. Plus the XML template, if you want to build it yourself.
        </p>
      </section>

      <section className="page-section" aria-labelledby="routes-title">
        <h2 id="routes-title">Which route do you need?</h2>
        <div className="panel-grid">
          <article className="panel">
            <span className="panel-icon" aria-hidden="true" style={{ fontWeight: 700 }}>1</span>
            <h3>Find the native feed</h3>
            <p>
              Most sites already publish one at <code>/feed/</code>, <code>/rss</code>, or{' '}
              <code>/atom.xml</code>. The{' '}
              <Link href="/tools/find-feed/" className="text-link">RSS feed finder</Link> checks the
              markup and every common path in one step.
            </p>
          </article>
          <article className="panel">
            <span className="panel-icon" aria-hidden="true" style={{ fontWeight: 700 }}>2</span>
            <h3>Assemble the platform URL</h3>
            <p>
              Big platforms expose feeds through fixed URL patterns — a channel ID here, a username
              there. The{' '}
              <Link href="/tools/find-feed/" className="text-link">platform guides</Link> list the
              pattern for 25 of them.
            </p>
          </article>
          <article className="panel">
            <span className="panel-icon" aria-hidden="true" style={{ fontWeight: 700 }}>3</span>
            <h3>Bridge a page with no feed</h3>
            <p>
              When nothing native exists, RSS-Bridge reads a public page and serves it as standard
              RSS. Social networks and closed platforms are the usual cases.
            </p>
          </article>
        </div>
      </section>

      <section className="page-section" aria-labelledby="instant-title">
        <h2 id="instant-title">Feed URLs you can generate right now</h2>
        <p>
          These patterns work today. Fill in the bracketed part, subscribe, done — each row links
          the step-by-step guide.
        </p>
        <div className="table-wrap">
          <table className="data-table" aria-label="Instant RSS feed URL generators">
            <thead>
              <tr>
                <th scope="col">Source</th>
                <th scope="col">Generated feed URL</th>
                <th scope="col">Guide</th>
              </tr>
            </thead>
            <tbody>
              {GENERATORS.map((g) => (
                <tr key={g.source}>
                  <td>{g.source}</td>
                  <td><code>{g.url}</code></td>
                  <td>
                    <Link href={`/tools/find-feed/${g.guide}/`} className="text-link">
                      How to assemble it
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="page-section" aria-labelledby="bridge-title">
        <h2 id="bridge-title">Bridge a site that has no feed</h2>
        <p>
          <a href="https://rss-bridge.org" target="_blank" rel="noopener noreferrer" className="text-link">
            RSS-Bridge
          </a>{' '}
          is the open-source standard for generating feeds from pages that publish none. Pick a
          bridge for the source (Instagram, Facebook, LinkedIn, Telegram), enter the username or
          page name, and it returns a feed URL in standard RSS format:
        </p>
        <div className="table-wrap">
          <table className="data-table" aria-label="RSS-Bridge URL pattern">
            <tbody>
              <tr>
                <th scope="row">Pattern</th>
                <td><code>https://[bridge-instance]/?action=display&amp;bridge=[BridgeName]&amp;u=[username]&amp;format=MrssFormat</code></td>
              </tr>
              <tr>
                <th scope="row">Example</th>
                <td><code>https://rss-bridge.org/bridge01/ (pick a bridge, generate the URL)</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The official demo instance is fine for trying it out. For feeds you check daily,
          self-hosting an instance is the reliable route — bridges are the least stable of the
          three generator routes because they depend on third-party page layouts.
        </p>
      </section>

      <section className="page-section" aria-labelledby="xml-title">
        <h2 id="xml-title">Write your own RSS XML</h2>
        <p>
          If you publish the site yourself, you don&rsquo;t need a generator — an RSS feed is a
          small XML file. Save this as <code>feed.xml</code> at your domain root, and add one item
          per post:
        </p>
        <div className="table-wrap">
          <table className="data-table" aria-label="Minimal RSS 2.0 template">
            <tbody>
              <tr>
                <td><pre style={{ margin: 0 }}><code>{RSS_XML}</code></pre></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Advertise it in your page markup with{' '}
          <code>&lt;link rel=&quot;alternate&quot; type=&quot;application/rss+xml&quot; href=&quot;/feed.xml&quot;&gt;</code>{' '}
          so readers and the feed finder can autodiscover it. <Link href="/what-is-rss/" className="text-link">What is RSS?</Link>{' '}
          explains what each element means.
        </p>
      </section>

      <section className="page-section" aria-labelledby="starters-title">
        <h2 id="starters-title">Once you have the feed URL</h2>
        <div className="panel-grid">
          <article className="panel">
            <h3><Link href="/best/rss-readers/" className="text-link">Best RSS readers</Link></h3>
            <p>Compare the seven best readers and aggregators of 2027, side by side.</p>
          </article>
          <article className="panel">
            <h3><Link href="/directory/" className="text-link">Publication directory</Link></h3>
            <p>Verified feed URLs for {PUBLICATIONS.length} leading publications, ready to subscribe.</p>
          </article>
          <article className="panel">
            <h3><Link href="/opml/" className="text-link">OPML bundles</Link></h3>
            <p>Import dozens of curated feeds into any reader in one click.</p>
          </article>
          <article className="panel">
            <h3><Link href="/tools/rss-validator/" className="text-link">RSS validator</Link></h3>
            <p>Check any generated feed URL for XML errors, missing elements, and bad dates.</p>
          </article>
        </div>
      </section>

      <section className="page-section page-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Frequently asked questions</h2>
        <FaqList items={FAQS} openFirst />
      </section>

      <CtaBand
        title="Read generated feeds as offline cards"
        primary={{ label: 'Download Curated Feeds APK', href: SITE.app.uptodown }}
        secondary={{ label: 'Find a site’s native feed', href: '/tools/find-feed/' }}
      >
        Version {SITE.app.version}, about {APK_MB} MB. Paste any feed URL — generated, bridged, or
        native — and read it free on Android, offline, with no account.
      </CtaBand>
    </PageShell>
  );
}

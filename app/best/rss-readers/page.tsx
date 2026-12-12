import Link from 'next/link';
import PageShell from '../../components/PageShell';
import FaqList from '../../components/FaqList';
import CtaBand from '../../components/CtaBand';
import { faqPageLd } from '../../lib/seo';
import { APK_MB, pageMetadata, pageUrl, SITE } from '../../lib/site';

const PATH = '/best/rss-readers/';
const PAGE_URL = pageUrl(PATH);
const TITLE = 'The 7 Best RSS Readers & Feed Aggregators in 2027 (Free, No Ads)';
const DESCRIPTION =
  'Compare the best RSS readers and feed aggregators in 2027 — Curated Feeds, Feedly, Inoreader, NewsBlur, Read You, Feeder, and FeedFlow. Free, offline, no algorithm.';

const CRUMBS = [
  { name: 'Home', url: '/' },
  { name: 'Best RSS readers', url: PATH },
];

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'best rss readers 2027',
    'rss aggregators',
    'best rss reader',
    'rss reader',
    'feed aggregators',
    'online rss aggregator',
    'feedly alternatives',
    'best free rss reader',
    'rss reader without ads',
  ],
  type: 'article',
});

const READERS = [
  {
    name: 'Curated Feeds',
    platform: 'Android (APK)',
    price: 'Free',
    ads: 'None — offline, no account',
    standout: 'Tactile cards you swipe offline; no account, no ads, no tracking.',
    url: '/#download',
    vs: null,
  },
  {
    name: 'Feedly',
    platform: 'Web, iOS, Android',
    price: 'Freemium',
    ads: 'Account upsells',
    standout: 'The default for teams, with AI summarizers on paid tiers.',
    url: '/tools/find-feed/',
    vs: '/why/feedly/',
  },
  {
    name: 'Inoreader',
    platform: 'Web, iOS, Android',
    price: 'Freemium',
    ads: 'Upsells, packed UI',
    standout: 'Rules and filters for power users who read everything.',
    url: '/tools/find-feed/',
    vs: '/why/inoreader/',
  },
  {
    name: 'NewsBlur',
    platform: 'Web, iOS, Android',
    price: 'Freemium / $3+ mo',
    ads: 'None',
    standout: 'Open-source veteran with trainable intelligence filters.',
    url: '/tools/find-feed/',
    vs: '/why/newsblur/',
  },
  {
    name: 'Read You',
    platform: 'Android',
    price: 'Free, open source',
    ads: 'None',
    standout: 'Material You design with full offline sync.',
    url: '/tools/find-feed/',
    vs: '/why/read-you/',
  },
  {
    name: 'Feeder',
    platform: 'Web, browser extension',
    price: 'Freemium',
    ads: 'None on free tier',
    standout: 'Minimal panel-style reading in the browser.',
    url: '/tools/find-feed/',
    vs: '/why/feeder/',
  },
  {
    name: 'FeedFlow',
    platform: 'Android, iOS',
    price: 'Free tier',
    ads: 'None on free tier',
    standout: 'A lightweight, modern reader without the dashboard feel.',
    url: '/tools/find-feed/',
    vs: '/why/feedflow/',
  },
];

const FAQS = [
  {
    q: 'What is the best free RSS reader in 2027?',
    a: 'For Android, Curated Feeds and Read You are the strongest free options — both are ad-free and work fully offline. Curated Feeds adds offline card caching and zero tracking out of the box.',
  },
  {
    q: 'Which RSS readers work offline?',
    a: 'Curated Feeds caches feeds as cards you can read anywhere, and Read You syncs for offline use. Web-first readers like Feedly and Feeder need a connection.',
  },
  {
    q: 'What is a good Feedly alternative without an account?',
    a: 'Curated Feeds needs no account at all: install the APK, paste feed URLs, and read. Read You and NewsBlur also de-emphasize accounts, though NewsBlur hosts your subscriptions server-side.',
  },
  {
    q: 'Is there an RSS reader with no ads and no algorithm?',
    a: 'Yes — Curated Feeds, Read You, NewsBlur, and Feeder all show feeds in publish order with no ad slots and no algorithmic reshuffling.',
  },
  {
    q: 'Can I move my subscriptions between readers?',
    a: 'Yes. Every reader here imports OPML, the standard subscription list format. Download a curated OPML bundle from our OPML page and you are set up in one click.',
  },
];

export default function BestRssReadersPage() {
  return (
    <PageShell crumbs={CRUMBS} data={[faqPageLd(FAQS, PAGE_URL)]} mainClass="sources-page">
      <section className="page-hero">
        <h1>The 7 Best RSS Readers &amp; Feed Aggregators in 2027</h1>
        <p className="page-lede">
          Every reader below follows feeds in publish order — no algorithm, no ad slots. Compare
          platform, price, and trade-offs side by side, then pair the one you pick with our verified
          feed directory.
        </p>
      </section>

      <section className="page-section" aria-labelledby="comparison-title">
        <h2 id="comparison-title">Side-by-side comparison</h2>
        <div className="table-wrap">
          <table className="data-table" aria-label="RSS reader comparison for 2027">
            <thead>
              <tr>
                <th scope="col">Reader</th>
                <th scope="col">Platform</th>
                <th scope="col">Price</th>
                <th scope="col">Ads &amp; algorithm</th>
                <th scope="col">Stand-out</th>
              </tr>
            </thead>
            <tbody>
              {READERS.map((r) => (
                <tr key={r.name}>
                  <td>
                    <strong>{r.name}</strong>
                    {r.vs && (
                      <>{' · '}<Link href={r.vs} className="text-link">vs Curated Feeds</Link></>
                    )}
                  </td>
                  <td>{r.platform}</td>
                  <td>{r.price}</td>
                  <td>{r.ads}</td>
                  <td>{r.standout}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note" style={{ marginTop: '1.5rem' }}>
          Every reader above imports OPML. Grab a curated bundle on our{' '}
          <Link href="/opml/" className="text-link">OPML downloads page</Link> and you are subscribed
          to 50+ verified feeds in one click.
        </p>
      </section>

      <section className="page-section" aria-labelledby="picked-title">
        <h2 id="picked-title">How we picked these seven</h2>
        <p>
          A reader earns a spot here if it follows feeds in publish order, does not inject ads into
          the reading view, and still works in 2027. Price and platform matter less than whether
          reading feels calm: you open the app, everything new is there, nothing shouts. Readers
          that resurface old items for engagement or gate basic features behind accounts did not
          make the list.
        </p>
      </section>

      <section className="page-section" aria-labelledby="feeds-title">
        <h2 id="feeds-title">Pair your reader with these feeds</h2>
        <div className="panel-grid">
          <article className="panel">
            <h3><Link href="/directory/" className="text-link">Publication directory</Link></h3>
            <p>Verified feed URLs for 52 leading publications — BBC, Reuters, The Verge, Wired.</p>
          </article>
          <article className="panel">
            <h3><Link href="/tools/find-feed/" className="text-link">Platform feed guides</Link></h3>
            <p>Feed URL patterns for 24 platforms: YouTube, Reddit, Pinterest, Telegram, and more.</p>
          </article>
          <article className="panel">
            <h3><Link href="/sources/" className="text-link">Curated topic feeds</Link></h3>
            <p>Twelve topic hubs from cybersecurity to climate science, each with section feeds.</p>
          </article>
          <article className="panel">
            <h3><Link href="/what-is-rss/" className="text-link">What is RSS?</Link></h3>
            <p>New to feeds? A plain-language explainer of RSS, Atom, and how syndication works.</p>
          </article>
        </div>
      </section>

      <section className="page-section page-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Frequently asked questions</h2>
        <FaqList items={FAQS} openFirst />
      </section>

      <CtaBand
        title="Read the best feeds on the best free reader"
        primary={{ label: 'Download Curated Feeds APK', href: SITE.app.uptodown }}
        secondary={{ label: 'Browse the feed directory', href: '/directory/' }}
      >
        Version {SITE.app.version}, about {APK_MB} MB. Free, offline, no account, no ads — the
        reader this comparison would pick for everyday reading.
      </CtaBand>
    </PageShell>
  );
}

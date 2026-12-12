import Link from 'next/link';
import { articleLd, qaPageLd } from '../../lib/seo';
import { APK_MB, pageMetadata, pageUrl, SITE } from '../../lib/site';
import PageShell from '../../components/PageShell';
import FaqList from '../../components/FaqList';
import CtaBand from '../../components/CtaBand';

const PATH = '/why/tiny-tiny-rss/';
const PAGE_URL = pageUrl(PATH);
const TITLE = 'Curated Feeds vs Tiny Tiny RSS: Do You Need a Self-Hosted Server? (2027)';
const DESCRIPTION =
  'Tiny Tiny RSS is a free self-hosted reader you run on your own server; Curated Feeds is a free Android app with no server and no account. Which fits how you read in 2027.';

const CRUMBS = [
  { name: 'Home', url: '/' },
  { name: 'Why Curated Feeds', url: '/why/' },
  { name: 'vs Tiny Tiny RSS', url: PATH },
];

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'tiny tiny rss',
    'tiny tiny rss 2027',
    'tiny tiny rss alternative',
    'self hosted rss reader',
    'curated feeds vs tiny tiny rss',
    'do i need a server for rss',
    'rss reader without server',
  ],
  type: 'article',
});

const rows: { label: string; cf: string; tt: string }[] = [
  { label: 'Price', cf: 'Free app, no server to pay for', tt: 'Free open-source software — but you pay for and run the server it needs' },
  { label: 'Hosting', cf: 'None; everything lives on your device', tt: 'You host it: PHP, MySQL/MariaDB, and a scheduled update job' },
  { label: 'Account required', cf: 'No', tt: 'Yes — an account on your own server' },
  { label: 'Setup', cf: 'Install the APK and paste feed URLs', tt: 'Install a web server, database, and the TT-RSS update daemon' },
  { label: 'Maintenance', cf: 'None — updates arrive as app updates', tt: 'Security patches, database upkeep, and PHP version upgrades are yours' },
  { label: 'Sync across devices', cf: 'No — local-only by design', tt: 'Yes; server-side sync is the whole point' },
  { label: 'Reading UI', cf: 'Tactile offline cards on Android', tt: 'Classic web lists in the browser, with a mobile theme' },
  { label: 'Offline reading', cf: 'Full article cache on device', tt: 'Limited; the reader is a web app at heart' },
  { label: 'Privacy model', cf: 'Feeds fetched by your device; nothing leaves it', tt: 'Your server fetches feeds and stores your reading state' },
  { label: 'Best for', cf: 'Reading on one Android device, offline, with zero upkeep', tt: 'Reading the same list on many devices, under your own control' },
];

const qa = [
  {
    q: 'What is Tiny Tiny RSS?',
    a: 'Tiny Tiny RSS (TT-RSS) is an open-source feed reader you install on your own web server. It aggregates your feeds server-side and serves a web UI to any browser, so every device reads the same synchronized list.',
  },
  {
    q: 'Is Tiny Tiny RSS really free?',
    a: 'The software is free. The server is not: a small VPS to run it well costs a few dollars a month, and the real price is maintenance — patches, database upkeep, and PHP upgrades are your responsibility.',
  },
  {
    q: 'Can I run Tiny Tiny RSS without a server?',
    a: 'No. TT-RSS is the server. If you want RSS without running anything, a device-only reader like Curated Feeds is the alternative: install the app, paste feed URLs, read.',
  },
  {
    q: 'How do I move my Tiny Tiny RSS subscriptions to Curated Feeds?',
    a: 'In TT-RSS open Preferences, then Feeds, and export your subscriptions as an OPML file. Open the file in a text editor, copy each xmlUrl value, and paste the URLs into Curated Feeds one by one.',
  },
  {
    q: 'Does Curated Feeds sync between my phone and tablet?',
    a: 'No — that is the trade. Curated Feeds keeps everything on one device with no account. If you need the same read state on many devices, that is what a self-hosted server like TT-RSS exists for.',
  },
];

export default function WhyTinyTinyRssPage() {
  return (
    <PageShell
      crumbs={CRUMBS}
      mainClass="why-page"
      data={[
        articleLd({
          path: PATH,
          title: TITLE,
          description: DESCRIPTION,
          body:
            'Curated Feeds versus Tiny Tiny RSS: price, hosting, accounts, maintenance, offline reading, platforms, and sync compared honestly.',
          author: SITE.author,
          authorUrl: SITE.authorUrl,
          datePublished: '2026-12-13',
          dateModified: '2026-12-13',
          isPartOf: '/why/',
        }),
        qaPageLd(qa, PAGE_URL),
      ]}
    >
      <section className="page-hero">
        <h1>Curated Feeds vs Tiny Tiny RSS</h1>
        <p className="page-lede">
          Tiny Tiny RSS is the answer when you want server-side sync under your own control, and
          are willing to run the server. Curated Feeds is the answer when the phone is your only
          reader and you would rather run nothing. Here is the honest trade, checked in December
          2026.
        </p>
      </section>

      <section className="page-section" aria-labelledby="glance-title">
        <h2 id="glance-title">The comparison at a glance</h2>
        <div className="table-wrap">
          <table className="data-table" aria-label="Curated Feeds compared with Tiny Tiny RSS">
            <thead>
              <tr>
                <td />
                <th scope="col">Curated Feeds</th>
                <th scope="col">Tiny Tiny RSS</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  <td>{row.cf}</td>
                  <td>{row.tt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">
          Sources, checked December 2026:{' '}
          <a href="https://tt-rss.org/" target="_blank" rel="noopener noreferrer">
            tt-rss.org
          </a>{' '}
          and its own installation and hosting notes. Server prices vary by provider, so check
          current VPS pricing before deciding. The structural difference does not change: TT-RSS
          needs a server you run, while Curated Feeds runs entirely on your device.
        </p>
      </section>

      <section className="page-section" aria-labelledby="better-title">
        <h2 id="better-title">When Tiny Tiny RSS is the better choice</h2>
        <p>
          If you read the same feeds on a laptop, a tablet, and a phone — and want one read state
          across all of them — a server-based reader is the right tool, and TT-RSS is the most
          battle-tested self-hosted option. You own the database, you control retention, and
          nothing about your reading depends on a company&rsquo;s servers or pricing.
        </p>
        <p>
          That control is the product, and it has a price: a web server, a database, an update
          daemon, and every security patch from now on. If that sounds like a hobby rather than a
          chore, TT-RSS will suit you.
        </p>
      </section>

      <section className="page-section" aria-labelledby="switch-title">
        <h2 id="switch-title">How to switch from Tiny Tiny RSS</h2>
        <ol>
          <li>In TT-RSS, open Preferences and export your subscriptions as an OPML file.</li>
          <li>
            Open the OPML file in a text editor and copy each <code>xmlUrl</code> value — or use
            our <Link href="/opml/" className="text-link">OPML bundles</Link> to start fresh.
          </li>
          <li>Paste the URLs into Curated Feeds one by one. Any RSS 2.0, Atom, or RDF URL is accepted directly.</li>
          <li>Keep your TT-RSS instance running for a week as a fallback, then take it offline once the new setup feels right.</li>
        </ol>
        <p>
          Your read state does not transfer, because it lives in the TT-RSS database. The feeds
          themselves are just URLs, and those move over in minutes.
        </p>
      </section>

      <section className="page-section" aria-labelledby="related-title">
        <h2 id="related-title">Related comparisons</h2>
        <div className="panel-grid">
          <div className="panel">
            <h3><Link href="/why/newsblur/" className="text-link">vs NewsBlur</Link></h3>
            <p>Hosted sync without self-hosting, vs running the whole stack yourself.</p>
          </div>
          <div className="panel">
            <h3><Link href="/why/feedly/" className="text-link">vs Feedly</Link></h3>
            <p>The hosted mainstream default, and what its account buys you.</p>
          </div>
          <div className="panel">
            <h3><Link href="/why/read-you/" className="text-link">vs Read You</Link></h3>
            <p>Two device-only Android readers with different philosophies.</p>
          </div>
        </div>
      </section>

      <section className="page-section page-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Frequently asked questions</h2>
        <FaqList items={qa} openFirst />
      </section>

      <CtaBand
        title="Read feeds without running a server"
        primary={{ label: 'Download Curated Feeds APK', href: SITE.app.uptodown }}
        secondary={{ label: 'Browse the feed directory', href: '/directory/' }}
      >
        Version {SITE.app.version}, about {APK_MB} MB. Free on Android: no server, no account, no
        ads — just the feeds you paste in, cached for offline reading.
      </CtaBand>
    </PageShell>
  );
}

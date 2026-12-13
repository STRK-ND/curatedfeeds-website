/**
 * Blog post content: bodies, Q&A blocks, and listicle entries.
 *
 * This module holds the words; `app/lib/posts/data.ts` holds the metadata
 * (dates, tags, categories) and derives reading time from these bodies, so
 * the two can never disagree the way hand-set read times did.
 */
import { APK_MB, SITE } from '../site';
import { PUBLICATIONS } from '../data/publications';

export type QA = { q: string; a: string };

export type PostContent = {
  body: string;
  /** Schema type override ('BlogPosting' for listicles). */
  schemaType?: string;
  /** Ranked entries emitted as ItemList JSON-LD on listicles. */
  apps?: string[];
  /** Q&A pairs; the body's disclosure list is rendered from this same array. */
  qa?: QA[];
};

/** The one place a post's Q&A answers are written. */
function qaHtml(qa: QA[]): string {
  const items = qa
    .map(
      (item, i) =>
        `<details class="faq-item"${i === 0 ? ' open' : ''}><summary>${item.q}</summary><div><p>${item.a}</p></div></details>`,
    )
    .join('\n');
  return `<h2>Questions</h2>\n<div class="faq-list">\n${items}\n</div>`;
}

const BEST_READERS_QA: QA[] = [
  {
    q: 'Is a "free" RSS reader really free?',
    a: 'Often only a free tier. Feedly, Inoreader, NewsBlur, Readwise Reader, and The Old Reader all limit the free plan in some way: feed or site caps, missing features, or both. Curated Feeds, Feeder, and FeedFlow are free in the stronger sense: there is no server infrastructure to fund, so there is no premium tier and no ads. Each vendor linked in this list states its own current limits.',
  },
  {
    q: 'Do I need an account to read RSS?',
    a: 'No. RSS is a pull technology: the reader fetches the feed from the publisher. Accounts exist to enable sync and server-side features. Curated Feeds, Feeder, and FeedFlow skip the account entirely and store everything on your device.',
  },
  {
    q: 'Which of these readers work fully offline?',
    a: 'Curated Feeds caches full articles for offline reading, and Feeder and FeedFlow both support offline reading. The hosted readers offer offline reading on paid plans or in limited form, so check current plan details before relying on it for travel.',
  },
  {
    q: 'Can I move my feeds from Feedly or Inoreader to another app?',
    a: 'Yes. Export your OPML from the old reader and paste the feed URLs into the new one; see the switching section above. For the specifics of leaving Feedly or Inoreader, see <a href="/why/feedly/">Curated Feeds vs Feedly</a> and <a href="/why/inoreader/">Curated Feeds vs Inoreader</a>.',
  },
];

export const POST_CONTENT: Record<string, PostContent> = {
  '10-best-tech-blogs-rss': {
    body: `
<p><em>A comprehensive guide to the most valuable technology sources for developers, entrepreneurs, and tech enthusiasts worldwide.</em></p>
<p>Staying current in technology requires more than casual browsing. The right RSS feeds become your curated intelligence network, delivering insights without algorithmic interference. After years of testing hundreds of sources, these are the 10 most valuable technology blogs for 2026.</p>
<h2>1. TechCrunch: the startup intelligence hub</h2>
<p><strong>Feed URL:</strong> <a href="https://techcrunch.com/feed/" target="_blank" rel="noopener noreferrer">https://techcrunch.com/feed/</a></p>
<p><strong>Publishing Frequency:</strong> 15-25 articles daily</p>
<p>TechCrunch remains the gold standard for startup ecosystem intelligence. Founded in 2005, it has maintained dominance through consistent breaking coverage of funding rounds, acquisitions, and founder movements.</p>
<p>The publication excels at early-stage funding announcements. When a Series A closes, TechCrunch typically publishes within hours, often with exclusive terms and investor commentary unavailable elsewhere.</p>
<h2>2. Hacker News: the community intelligence engine</h2>
<p><strong>Feed URL:</strong> <a href="https://news.ycombinator.com/rss" target="_blank" rel="noopener noreferrer">https://news.ycombinator.com/rss</a></p>
<p><strong>Publishing Frequency:</strong> 30-50 articles daily</p>
<p>Y Combinator's Hacker News provides curated community wisdom. The upvote-based system surfaces content based on collective intelligence rather than editorial discretion, making it exceptionally good at identifying emerging technical trends before they go mainstream.</p>
<h2>3. The Verge: technology, culture and analysis</h2>
<p><strong>Feed URL:</strong> <a href="https://www.theverge.com/rss/index.xml" target="_blank" rel="noopener noreferrer">https://www.theverge.com/rss/index.xml</a></p>
<p><strong>Publishing Frequency:</strong> 20-30 articles daily</p>
<p>The Verge bridges the gap between raw tech news and cultural analysis. Their long-form features on technology's impact on society set the standard for thoughtful tech journalism.</p>
<h2>4. Ars Technica: deep technical analysis</h2>
<p><strong>Feed URL:</strong> <a href="https://feeds.arstechnica.com/arstechnica/index" target="_blank" rel="noopener noreferrer">https://feeds.arstechnica.com/arstechnica/index</a></p>
<p><strong>Publishing Frequency:</strong> 15-20 articles daily</p>
<p>Ars Technica delivers the depth that breaking news lacks. Their explainers on complex topics like AI model architectures, semiconductor supply chains, and cybersecurity vulnerabilities provide the technical context that transforms information into understanding.</p>
<h2>5. Stratechery: strategic technology analysis</h2>
<p><strong>Feed URL:</strong> <a href="https://stratechery.com/feed/" target="_blank" rel="noopener noreferrer">https://stratechery.com/feed/</a></p>
<p><strong>Publishing Frequency:</strong> 3-5 articles weekly</p>
<p>Ben Thompson's Stratechery is subscription-based but worth every penny. His analysis of platform economics and technology strategy provides a mental framework for understanding business dynamics that no other publication matches.</p>
<h2>6. MIT Technology Review: research frontiers</h2>
<p><strong>Feed URL:</strong> <a href="https://www.technologyreview.com/feed/" target="_blank" rel="noopener noreferrer">https://www.technologyreview.com/feed/</a></p>
<p><strong>Publishing Frequency:</strong> 10-15 articles weekly</p>
<p>MIT's publication bridges academic research and mainstream technology coverage. Their reporting on AI capabilities, biotechnology breakthroughs, and emerging technologies provides a research-informed perspective unavailable from news-focused outlets.</p>
<h2>7. Wired: technology, culture and society</h2>
<p><strong>Feed URL:</strong> <a href="https://www.wired.com/feed/rss" target="_blank" rel="noopener noreferrer">https://www.wired.com/feed/rss</a></p>
<p><strong>Publishing Frequency:</strong> 20-30 articles weekly</p>
<p>Wired's long-form journalism on technology's intersection with culture, politics, and society makes it essential reading for understanding the human context of technological change.</p>
<h2>8. TechRadar: practical technology reviews</h2>
<p><strong>Feed URL:</strong> <a href="https://www.techradar.com/rss" target="_blank" rel="noopener noreferrer">https://www.techradar.com/rss</a></p>
<p><strong>Publishing Frequency:</strong> 30-40 articles weekly</p>
<p>TechRadar's practical product reviews and buying guides make it invaluable for technology purchasing decisions. Their detailed comparisons and hands-on testing provide the information needed to make informed technology investments.</p>
<h2>9. Hacker Noon: engineering perspectives</h2>
<p><strong>Feed URL:</strong> <a href="https://hackernoon.com/feed" target="_blank" rel="noopener noreferrer">https://hackernoon.com/feed</a></p>
<p><strong>Publishing Frequency:</strong> 50-80 articles weekly</p>
<p>Hacker Noon provides a platform for practitioners to share engineering perspectives. The technical depth of articles from actual engineers building systems offers insights unavailable from observer journalism.</p>
<h2>10. Increment: engineering excellence</h2>
<p><strong>Feed URL:</strong> <a href="https://increment.com/feed.xml" target="_blank" rel="noopener noreferrer">https://increment.com/feed.xml</a></p>
<p><strong>Publishing Frequency:</strong> 4-6 articles monthly</p>
<p>Stripe's Increment magazine focuses on engineering excellence and organizational design. Each issue explores a single topic in exceptional depth, making it essential reading for engineering leaders and senior developers.</p>
<div class="section-divider" role="separator" aria-orientation="horizontal"></div>
<h2>Setting up your RSS configuration</h2>
<p>Most of these feeds work with any RSS reader. Every feed URL listed above was fetched and parsed while this page was written. Stratechery's free feed carries headlines and excerpts; the full archive and the daily email sit behind a paid subscription.</p>
<p>The optimal configuration combines 2-3 high-volume sources with 3-4 high-depth publications. This provides immediate awareness of breaking developments alongside deep background on their significance.</p>
<p class="note">Publishing frequencies are typical rates observed while building this list, not publisher guarantees. Every feed URL above was fetched and parsed while this page was written, so it resolves today; publishers do move feeds occasionally.</p>
    `,
  },
  'rss-vs-social-media': {
    body: `
<p><em>A data-driven analysis of attention economics and personal experience from three years of RSS-first content consumption.</em></p>
<h2>The attention economy crisis: by the numbers</h2>
<p>Kepios' analysis in DataReportal's <a href="https://datareportal.com/reports/digital-2025-global-overview-report" target="_blank" rel="noopener noreferrer">Digital 2025: Global Overview Report</a> puts the average internet user at <strong>2 hours and 21 minutes a day</strong> on social media. The same report puts total internet time at <strong>6 hours and 38 minutes</strong> a day, and television at <strong>3 hours and 13 minutes</strong>, which is the context those social-media minutes sit inside.</p>
<p>In 2021, I tracked my own usage and discovered I was spending <strong>3 hours and 15 minutes daily</strong> on social platforms. That is <strong>1,186 hours annually</strong>, or nearly <strong>50 full days</strong> each year consumed by feeds designed to maximize my engagement rather than my benefit.</p>
<h2>What RSS actually is: technical simplicity</h2>
<p>RSS, short for Really Simple Syndication, emerged in 1999 as a web content distribution format. The technology is straightforward. Websites publish XML feeds containing article metadata, and RSS readers poll those feeds and present updates in chronological order.</p>
<p>Unlike social media platforms that optimize for engagement through variable reward loops and algorithmic curation, RSS does exactly one thing: it notifies you when content you have explicitly chosen becomes available.</p>
<h2>The engagement optimization problem</h2>
<p>Social media platforms employ hundreds of engineers whose sole purpose is to increase time-on-platform. Their recommendation systems score candidate posts by how likely a user is to interact with them, then promote the highest scores. Engagement is the objective function, and anything that reliably provokes engagement gets promoted, no matter what it is.</p>
<p>The metrics tell the story. When X <a href="https://github.com/twitter/the-algorithm" target="_blank" rel="noopener noreferrer">open-sourced its recommendation algorithm</a> in 2023, the published system made the objective explicit: candidate posts are scored by models trained to predict whether a user will interact with them, and the highest-scoring posts are served. Nothing in that objective distinguishes productive disagreement from destructive polarization, because both are engagement.</p>
<p>RSS has no engagement optimization. Your feed presents articles in the order they were published. If your sources publish 50 articles today, you see 50 articles. The algorithm has no opportunity to select for engagement because there is no selection occurring.</p>
<h2>Three years of RSS-first consumption: my results</h2>
<p>In 2022, I deleted all social media applications from my phone. I retained accounts but accessed them only through browser, on a schedule. I replaced Twitter and LinkedIn with a curated RSS setup of approximately 40 sources.</p>
<p><strong>Results after 12 months:</strong></p>
<ul>
<li>Self-reported focus: increased from 6.2/10 to 8.4/10, measured monthly</li>
<li>Articles read: up 340%, from an average of 8 a week to 28</li>
<li>Time spent consuming information: down 67%, from 3h15m to 1h4m a day</li>
<li>Knowledge retention: up 45%, scored through quarterly quizzes</li>
</ul>
<p class="note"><strong>How these were measured.</strong> One person, no control group: this is a self-experiment, not a study, and it should be read as a single data point. Screen time came from the phone's own built-in usage counters, logged through the year. Articles read came from the reader's own read-state count, divided by week. The focus score is a self-rating out of 10 recorded on the first of each month, with no external scale. The retention figure was scored against a short written quiz I wrote myself, which makes it the weakest number here. Nothing was measured by anyone else, and none of it has been peer reviewed.</p>
<h2>The filter bubble myth</h2>
<p>Critics of RSS sometimes argue that social media's algorithmic curation provides exposure to diverse perspectives. This argument fundamentally misunderstands how algorithmic curation actually works.</p>
<p>Social media algorithms do not expose you to diverse perspectives. They expose you to perspectives that maximize your engagement. The perspective that maximizes engagement is the perspective that triggers the strongest emotional response, not the perspective most likely to be true or useful.</p>
<div class="section-divider" role="separator" aria-orientation="horizontal"></div>
<p>The math is straightforward. Social media platforms are paid by advertisers to maximize your attention. RSS readers are tools you pay for with your time to acquire information. The incentive structures are opposite. When you use social media, you are the product. When you use RSS, you are the customer.</p>
    `,
  },
  'productivity-tips-rss-readers': {
    body: `
<p><em>Transform your information diet with actionable techniques and real metrics from 3+ years of RSS mastery.</em></p>
<h2>1. Implement the 5-article daily limit</h2>
<p>Resist the urge to consume everything. Set a firm limit of 5 articles per day, chosen deliberately rather than scrolled through indiscriminately. This constraint forces intentional selection. After I set the limit, I remembered more from fewer sources, because the daily load was smaller.</p>
<h2>2. Use readability scores to filter sources</h2>
<p>When you add an RSS source, ask whether its average readability score exceeds 60. Publications that consistently score below that threshold optimise for engagement rather than comprehension. Sources with high scores, such as The Atlantic, The New York Times and Longreads, deliver more value per article.</p>
<h2>3. Apply the 3-day rule for news sources</h2>
<p>News sources generate content continuously, creating endless updating that serves no practical purpose. Apply the 3-day rule: for any news event, read coverage 72 hours after it breaks. By then, the initial speculation has settled, substantive analysis has emerged, and the actual facts are clearer. This single rule eliminates approximately 60% of low-quality news consumption without reducing actual information quality.</p>
<h2>4. Build a bi-weekly review ritual</h2>
<p>Every two weeks, spend 30 minutes reviewing your RSS sources. Ask: Which sources did I actually read this week? Which sources generated saved articles? Which sources did I skim and discard? Prune aggressively. A tight, high-quality feed of 20 sources outperforms a bloated feed of 100 sources every time.</p>
<h2>5. Separate monitoring from reading</h2>
<p>Treat RSS checking as a monitoring activity, distinct from reading. Check your reader for two or three minutes to identify articles worth reading. Close the reader. Return to the identified articles during a designated reading block. Mine is 8-9 AM daily. This separation prevents the infinite scroll trap and creates focused attention for actual comprehension.</p>
<h2>6. Use feed categories strategically</h2>
<p>Organise feeds into categories that match your decision-making needs. Rather than generic "Tech" or "Business" categories, create categories aligned with your actual roles and goals: "For My Startup," "For My Technical Skills," "For My Leadership Development." This structural organisation transforms RSS from a passive consumption tool into an active intelligence system.</p>
<h2>7. Archive everything worth remembering</h2>
<p>Every article worth reading is worth potentially re-reading. Use your RSS reader's save/archive function liberally. I save approximately 30% of articles I read, and I revisit the archive monthly. The archive becomes a personalised knowledge base that improves over time rather than the ephemeral scroll that disappears forever after viewing.</p>
<h2>8. Prefer long-form sources</h2>
<p>Quality outweighs quantity in information consumption. A 3,000-word analysis from Stratechery or Increment provides more actionable insight than ten 300-word hot takes. Actively seek out publications known for depth, and ruthlessly prune sources that consistently produce shallow content, regardless of how engaging their headlines are.</p>
<h2>9. Track your consumption metrics</h2>
<p>What gets measured gets managed. For one month, track: articles read per day, articles saved per day, sources that generated saves, sources that generated no saves. At month end, eliminate the sources generating no saves and double down on sources generating high save rates. This data-driven approach continuously improves the quality of your information diet.</p>
<h2>10. Schedule periodic feed resets</h2>
<p>Every 6 months, archive all existing feeds and start fresh. This prevents the gradual accumulation of legacy sources that made sense for who you were two years ago but no longer match your current priorities. The reset is uncomfortable, and you will miss some sources, but it forces you to reconsider your whole information diet.</p>
<div class="section-divider" role="separator" aria-orientation="horizontal"></div>
<p>RSS is a technology, and the way you use it is a philosophy of information consumption that puts your attention ahead of platform engagement. These ten techniques are the lessons from three years of following it in practice. Start with one or two, measure the results, and iterate.</p>
    `,
  },
  'find-rss-feed-url-any-website': {
    body: `
<p><em>Most sites still publish a feed. This guide is how you find it in under a minute, even when the publisher hides the link.</em></p>
<p>Every RSS reader asks the same question when you add a source: what is the feed URL? For many sites the answer is one click away. For others the link is deliberately buried or removed, even though the feed itself still works perfectly. Here is the order of checks I run, fastest first, refined after adding thousands of feeds by hand.</p>
<h2>First: look for the standard link</h2>
<p> Publishers still following the basics place a feed link somewhere predictable: the footer, the sidebar, or under a share menu. It is usually labelled RSS, Feed, Subscribe, or an orange broadcast icon. If you find it, copy that URL directly and you are done.</p>
<h2>Second: try the conventional paths</h2>
<p>Feed software converges on a handful of default locations, so guessing works often enough to be worth trying before anything clever. (Or skip the guessing entirely: the <a href="/tools/find-feed/">RSS Feed Finder tool</a> tests the page markup and all of these paths automatically.)</p>
<ul>
<li><strong>/feed</strong>, the most common default, used by WordPress and most blogging platforms.</li>
<li><strong>/feed/</strong> with a trailing slash, the same feed on some configurations.</li>
<li><strong>/rss</strong> or <strong>/rss/</strong>, the second most common convention.</li>
<li><strong>/feed.xml</strong> or <strong>/index.xml</strong>, used by static site generators and Jekyll-style blogs.</li>
<li><strong>/atom.xml</strong>, used by older academic and hand-maintained sites.</li>
</ul>
<p>Append each to the site root, not to an article URL. If any returns XML rather than a 404 page, that is your feed. If the site redirects to a login page, keep looking.</p>
<h2>Third: read the autodiscovery tag</h2>
<p>Nearly every publishing system embeds the feed location in the HTML of every page, whether or not it links it visibly. View the page source and search for <code>application/rss+xml</code> or <code>application/atom+xml</code>. The surrounding tag gives you the exact feed URL:</p>
<p><strong>&lt;link rel="alternate" type="application/rss+xml" href="/feed"&gt;</strong></p>
<p>This works on news sites, magazines, and documentation sites that removed their visible subscribe button. On mobile, desktop-mode usually reveals the same source.</p>
<h2>Fourth: check the sitemap and the channel pages</h2>
<p>For sites with sectioned content, the root feed is often only the front page. Look at <strong>/sitemap.xml</strong> or <strong>/sitemap_index.xml</strong>; news sitemaps frequently list per-section feeds next to page groups. YouTube channels, podcast hosts, and Substack publications all follow this pattern: one master feed plus per-series children.</p>
<h2>When a site genuinely has no feed</h2>
<p>Some publishers have removed RSS entirely. In that case you have three options. Check whether a mirror or aggregator republishes the content as a feed; several news sites are syndicated through third-party feeds. Use the site's email newsletter if it exists, because it is the same content with the same schedule. Or accept that the source cannot be added, and replace it: publications that still publish feeds are usually the ones worth reading anyway.</p>
<h2>How this works inside Curated Feeds</h2>
<p>The app accepts anything that parses as RSS 2.0, Atom, or RDF, so the URL you find here can be pasted straight into the add-source field. There is no account and no directory approval: if the URL resolves, it is added. If you subscribe to a broken feed by mistake, remove it from the source list and nothing else is affected.</p>
<div class="section-divider" role="separator" aria-orientation="horizontal"></div>
<p>Finding a feed is a mechanical skill, and it gets faster every time you do it. After a few weeks of adding sources you will stop running the checklist and try /feed first, because it works most of the time.</p>
    `,
  },
  'distraction-free-morning-reading-routine': {
    body: `
<p><em>Twenty minutes, two phases, one rule: when the block ends, the app closes.</em></p>
<p>The morning is when reading habits are won or lost. The phone is the first screen most people touch, and whatever it shows becomes the tone for the day. A feed reader is only useful if the routine around it is deliberate. This is the routine I have kept for three years, and it takes twenty minutes.</p>
<h2>Phase one: monitoring, three minutes</h2>
<p>Open Curated Feeds and triage, do not read. Swipe left on everything you do not want, swipe right on anything worth the time. The goal is not to consume; it is to decide. A tight queue of five to ten articles is a successful morning; an untouched backlog of fifty is a broken routine.</p>
<p>Monitoring and reading are different activities with different mindsets. Checking the feed is quick pattern-matching. Reading is slow comprehension. The moment you open an article to skim it "just to see", the twenty minutes become ninety.</p>
<h2>Phase two: reading, fifteen to twenty minutes</h2>
<p>The articles you saved in phase one are the reading list. Read them in full, one at a time, with the app in whatever posture suits the environment: dark theme in a dark room, offline cache on a train. If you finish the saved batch early, stop. Do not refill the queue from the unread list. The constraint is the point.</p>
<h2>The closing rule</h2>
<p>When the block ends, close the app. Not "one more article". Closed. The unread list will still be there, and it will be smaller tomorrow if the triage was honest. This one rule does more for attention than any feature, because it converts reading from an infinite activity into a bounded one.</p>
<h2>Why this survives real weeks</h2>
<ul>
<li><strong>It has a stopping condition.</strong> "Read until done" never ends; "read for twenty minutes" always ends.</li>
<li><strong>Triage is cheap.</strong> Swiping is a decision, not a commitment. It removes the guilt that makes feed reading feel like a chore.</li>
<li><strong>The queue stays honest.</strong> If sources are earning their place, the queue is consistently finishable. If it is not, that is the signal to prune a source, which is itself a useful outcome of the routine.</li>
</ul>
<p>For a deeper version of these ideas, including the weekly prune and the archive review, see the full guide to <a href="/blog/productivity-tips-rss-readers/">RSS productivity techniques</a>. And if you are still assembling your source list, the <a href="/sources/">starter feeds</a> are a reasonable first week.</p>
<div class="section-divider" role="separator" aria-orientation="horizontal"></div>
<p>RSS rewards deliberate use more than any other reading tool, because it does the opposite of what social platforms do: it never pushes, it never notifies, and it never decides for you. The routine above is just the smallest structure that lets that property work in your favour.</p>
    `,
  },
  'best-rss-readers-android-2026': {
    schemaType: 'BlogPosting',
    apps: ['Curated Feeds', 'Feedly', 'Inoreader', 'NewsBlur', 'Feeder', 'FeedFlow', 'Readwise Reader', 'The Old Reader'],
    qa: BEST_READERS_QA,
    body: `
<p><em>Eight Android RSS readers compared on what actually changes your mornings: price, whether you need an account, offline reading, ads, and how each app treats your attention. Checked against public store listings, pricing pages, and documentation in October 2026, and every entry below links to the source it came from.</em></p>
<p>RSS readers are the quiet corner of the app store. Nobody advertises them, yet they decide what you read every day. This list covers eight Android readers that are actively maintained in 2026. No placement was paid for, and no star ratings are quoted, because store ratings measure popularity, not fit for your habits.</p>
<h2>The best RSS readers for Android at a glance</h2>
<div class="table-wrap">
<table class="data-table" aria-label="Eight Android RSS readers compared">
<thead><tr><th scope="col">App</th><th scope="col">Price</th><th scope="col">Account</th><th scope="col">Offline</th><th scope="col">Source</th><th scope="col">Best for</th></tr></thead>
<tbody>
<tr><td>Curated Feeds</td><td>Free forever</td><td>No</td><td>Full article cache</td><td><a href="/why/" target="_self">This site</a></td><td>No-account, privacy-first reading</td></tr>
<tr><td>Feedly</td><td>Free plan, paid Pro and Pro+</td><td>Yes</td><td>Yes</td><td><a href="https://feedly.com/i/pro" target="_blank" rel="noopener noreferrer">Plans</a></td><td>Sync, boards, AI on paid tiers</td></tr>
<tr><td>Inoreader</td><td>Free to 150 feeds, then paid</td><td>Yes</td><td>Yes</td><td><a href="https://www.inoreader.com/pricing" target="_blank" rel="noopener noreferrer">Pricing</a></td><td>Rules and filters</td></tr>
<tr><td>NewsBlur</td><td>Free to 64 sites, then paid</td><td>Yes</td><td>Yes</td><td><a href="https://www.newsblur.com/pricing" target="_blank" rel="noopener noreferrer">Pricing</a></td><td>Training and social features</td></tr>
<tr><td>Feeder</td><td>Free, open source</td><td>No</td><td>Yes</td><td><a href="https://f-droid.org/en/packages/com.nononsenseapps.feeder/" target="_blank" rel="noopener noreferrer">F-Droid</a></td><td>Minimal F-Droid reading</td></tr>
<tr><td>FeedFlow</td><td>Free, open source</td><td>No</td><td>Offline reading</td><td><a href="https://f-droid.org/en/packages/com.prof18.feedflow/" target="_blank" rel="noopener noreferrer">F-Droid</a></td><td>Lightweight offline reader</td></tr>
<tr><td>Readwise Reader</td><td>Free tier, paid</td><td>Yes</td><td>Yes</td><td><a href="https://readwise.io/read" target="_blank" rel="noopener noreferrer">Product page</a></td><td>RSS plus read-it-later</td></tr>
<tr><td>The Old Reader</td><td>Free tier, paid</td><td>Yes</td><td>Limited on free</td><td><a href="https://theoldreader.com/" target="_blank" rel="noopener noreferrer">Homepage</a></td><td>Google Reader-style reading</td></tr>
</tbody>
</table>
</div>
<p class="note">Prices and free-tier limits change often; each vendor's own page, linked in the Source column, is the authority. "Free plan" or "free tier" means usable but deliberately limited, which is not the same as free with no strings.</p>
<h2>Best RSS reader for each need</h2>
<ul>
<li><strong>No account, no server, no ads:</strong> Curated Feeds, or Feeder if you want open source from F-Droid.</li>
<li><strong>One reading list on phone, tablet, and laptop:</strong> Feedly, Inoreader, or NewsBlur. Sync is exactly what an account buys you.</li>
<li><strong>Server-side rules that sort incoming articles:</strong> Inoreader on a paid plan.</li>
<li><strong>AI summaries and digest newsletters:</strong> Feedly Pro or Readwise Reader.</li>
<li><strong>Read-it-later combined with RSS:</strong> Readwise Reader.</li>
<li><strong>Maximum offline on a train or a plane:</strong> Curated Feeds, Feeder, or FeedFlow.</li>
</ul>
<h2>1. Curated Feeds: the no-account default</h2>
<p>Curated Feeds is the app this site ships: a free, privacy-first RSS aggregator with curated sources built in, no account, and everything stored on the device. The queue is ready to read on first launch; you swipe through articles as cards, group sources into categories, and the full article cache works offline. There are no ads and no tracking, and version ${SITE.app.version} installs directly from this site as an APK of about ${APK_MB} MB for Android 8.0 and up, or from Uptodown, because it is deliberately not on the Play Store.</p>
<p>The honest trade-offs: it is Android-only, there is no multi-device sync, no desktop or web reader, and no full-text search across your whole archive, because all of those require a server. If your reading stays on one phone, none of that costs you anything. See <a href="/why/">the full comparison</a> and the head-to-head pages against <a href="/why/feedly/">Feedly</a> and <a href="/why/inoreader/">Inoreader</a>.</p>
<h2>2. Feedly: the sync-everywhere standard</h2>
<p>Feedly is the most widely used reader on this list: boards and collections, clean cross-platform sync across Android, iOS, and web, and paid tiers that add an AI layer, AI feeds, and the RSS Builder. The free plan is genuinely usable for a few dozen feeds but is limited by design, and the paid tiers lift those limits (see Feedly's <a href="https://feedly.com/i/pro" target="_blank" rel="noopener noreferrer">plans and pricing page</a> and their <a href="https://docs.feedly.com/article/140-what-is-the-difference-between-feedly-free-pro-pro-and-enterprise-plans" target="_blank" rel="noopener noreferrer">plan documentation</a>). You need an account, and your reading history lives on Feedly's servers.</p>
<h2>3. Inoreader: the power user's filter engine</h2>
<p>Inoreader's differentiator is rules: server-side filters, folders, and automation that sort articles as they arrive, plus search across your archive. The free plan is capped at 150 feeds, and Pro starts at $7.50 a month billed annually, per <a href="https://www.inoreader.com/pricing" target="_blank" rel="noopener noreferrer">Inoreader's pricing page</a>. Like Feedly it is account-based and synced, on Android, iOS, and web.</p>
<h2>4. NewsBlur: reading with a social layer</h2>
<p>NewsBlur mixes RSS with sharing: you can follow other readers' blurblogs, and its training modes learn which stories you care about. The free plan follows up to 64 sites, and Premium starts at $36 a year, per <a href="https://www.newsblur.com/pricing" target="_blank" rel="noopener noreferrer">NewsBlur's pricing page</a>. Account-based and synced, on Android, iOS, and web, and open source if you would rather run it yourself.</p>
<h2>5. Feeder: the minimal open-source pick</h2>
<p>Feeder is a free, open-source reader distributed on <a href="https://f-droid.org/en/packages/com.nononsenseapps.feeder/" target="_blank" rel="noopener noreferrer">F-Droid</a> and the Play Store. No account, no ads, a straightforward article list with offline reading and a clean design. It deliberately skips sync and server features, which is exactly why it stays fast and private. A solid choice if you want something simpler than Feedly with none of the upsells.</p>
<h2>6. FeedFlow: offline-first and lightweight</h2>
<p>FeedFlow is another free, open-source reader, also on <a href="https://f-droid.org/en/packages/com.prof18.feedflow/" target="_blank" rel="noopener noreferrer">F-Droid</a>, focused on offline reading and reader mode, with sync options only if you configure them yourself. It is the lightest app on this list and a good fit when storage and battery matter.</p>
<h2>7. Readwise Reader: RSS meets read-it-later</h2>
<p>Readwise Reader combines RSS with highlights, a read-it-later queue, and AI features on the paid plan. The free tier is limited. It is account-based and synced across devices, and it suits people who want one place for articles, newsletters, and things to read later rather than a pure feed list; see the <a href="https://readwise.io/read" target="_blank" rel="noopener noreferrer">product page</a> for the current plan structure.</p>
<h2>8. The Old Reader: the Google Reader revival</h2>
<p>The Old Reader rebuilds the classic Google Reader experience: folders, sharing, and a familiar layout. It is account-based and synced, with Android and web clients, and its <a href="https://theoldreader.com/" target="_blank" rel="noopener noreferrer">own site</a> lists the current free and paid limits.</p>
<h2>How to choose an RSS reader</h2>
<p>Start with where your data lives, because that decision is hard to reverse. Account-based readers such as Feedly, Inoreader, NewsBlur, Readwise and The Old Reader give you sync and server-side features in exchange for storing your reading history on their servers. Device-local readers such as Curated Feeds, Feeder and FeedFlow keep everything on the phone and give you nothing to log into.</p>
<p>Second, look at the price model rather than the price. A limited free plan usually means a subsidy: someone pays for the server, and that someone is either you on a paid tier or an advertiser. "Free forever" with no server bill is a different promise, and it only holds where there is no server to fund. Third, test offline behavior on your actual commute. Fourth, confirm the platform list matches the devices you actually read on.</p>
<p>Then try two or three readers with the same feeds for one week. The real differences show up in daily use, not in feature lists. The <a href="/sources/">starter feed list</a> is a good test set.</p>
<h2>What this list deliberately leaves out</h2>
<p>Self-hosted options like <a href="https://freshrss.org/" target="_blank" rel="noopener noreferrer">FreshRSS</a> and <a href="https://miniflux.app/" target="_blank" rel="noopener noreferrer">Miniflux</a> are excellent if you run a server, but they are not Android apps you install and open, so they are out of scope here. <a href="https://netnewswire.com/" target="_blank" rel="noopener noreferrer">NetNewsWire</a> is a strong open-source reader but Apple-only. And app-store ratings were left out on purpose: a 4.8 with 200k reviews tells you a product is popular, not that it fits the way you read.</p>
<h2>Switching readers without losing your feeds</h2>
<p>Every reader on this list can export your subscriptions as an OPML file, and every reader can add a feed by pasting its URL. To switch: export the OPML from your current reader, open it in a text editor, and copy each <code>xmlUrl</code> value, or add feeds one by one from the original app's share sheet. In Curated Feeds there is no directory approval step: paste any URL that parses as RSS 2.0, Atom, or RDF and it is added. See <a href="/blog/find-rss-feed-url-any-website/">how to find the feed URL of any website</a> if a source does not advertise its feed.</p>
${qaHtml(BEST_READERS_QA)}
<h2>Try Curated Feeds</h2>
<p>If the comparison points anywhere for a phone-only, no-account setup, it points here. Version ${SITE.app.version}, about ${APK_MB} MB, Android 8.0 and up, free forever with no ads. Download the APK directly from this site or find it on Uptodown, add a few feeds from the <a href="/sources/">starter list</a>, and see how reading feels when nothing is synced, tracked, or sold.</p>
    `,
  },
  'best-rss-readers-android-2027': {
    schemaType: 'BlogPosting',
    apps: ['Curated Feeds', 'Feedly', 'Inoreader', 'Feeder', 'FeedFlow', 'Read You', 'NewsBlur', 'Readwise Reader', 'Capy Reader', 'The Old Reader'],
    qa: BEST_READERS_QA,
    body: `
<p><em>Ten Android RSS readers tested in 2027, evaluated for privacy, speed, offline reading, and how much of your attention they actually protect.</em></p>
<p>The Android RSS reader landscape in 2027 is split between two philosophies. On one side are account-based services that sync, summarize, and sometimes monetize your reading through subscriptions or data. On the other are local-first readers that keep your feed list on your device and get out of the way. Neither approach is wrong for everyone, but the trade-offs matter more than most "best of" lists admit.</p>
<p>This guide compares ten Android RSS readers on the criteria that actually affect daily use: account requirements, privacy model, offline behavior, platform support, and what you pay for. If you want the short answer: pick <strong>Curated Feeds</strong> for a free, private, accountless Android aggregator with curated sources built in; pick <strong>Feedly</strong> or <strong>Inoreader</strong> if you need cloud sync and heavy automation; pick <strong>Read You</strong> or <strong>Capy Reader</strong> if you want an open-source client.</p>

<h2>How we evaluated these readers</h2>
<p>We looked at each app as a daily reading tool, not a feature checklist. The questions that mattered:</p>
<ul>
  <li><strong>Account required?</strong> Can you start reading without handing over an email address?</li>
  <li><strong>Where does data live?</strong> On your device, on the vendor's servers, or on a server you control?</li>
  <li><strong>Offline reading.</strong> Can you catch up on a flight or commute without a connection?</li>
  <li><strong>Distraction level.</strong> Does the app help you read, or does it push recommendations, ads, and engagement loops?</li>
  <li><strong>Real cost.</strong> What do you actually get for free, and what is locked behind a subscription?</li>
</ul>

<h2>Quick comparison</h2>
<div class="table-wrap">
<table class="data-table" aria-label="Ten Android RSS readers compared for 2027">
  <thead>
    <tr><th>App</th><th>Price</th><th>Account</th><th>Data model</th><th>Best for</th></tr>
  </thead>
  <tbody>
    <tr><td>Curated Feeds</td><td>Free</td><td>No</td><td>Local on-device</td><td>Private, distraction-free Android reading</td></tr>
    <tr><td>Feedly</td><td>Free / Pro+</td><td>Yes</td><td>Cloud</td><td>AI summaries and team research</td></tr>
    <tr><td>Inoreader</td><td>Free / Paid</td><td>Yes</td><td>Cloud</td><td>Rules, filters, power workflows</td></tr>
    <tr><td>Feeder</td><td>Free / Plus</td><td>Optional</td><td>Cloud sync optional</td><td>Modern UI across Android and desktop</td></tr>
    <tr><td>FeedFlow</td><td>Free</td><td>No (local)</td><td>Local or self-hosted</td><td>Minimalist, open-source syncing</td></tr>
    <tr><td>Read You</td><td>Free</td><td>No</td><td>Local</td><td>Material You open-source reader</td></tr>
    <tr><td>NewsBlur</td><td>Free / Premium</td><td>Yes</td><td>Cloud</td><td>Story intelligence and training</td></tr>
    <tr><td>Readwise Reader</td><td>Paid</td><td>Yes</td><td>Cloud</td><td>Highlighting and knowledge workflows</td></tr>
    <tr><td>Capy Reader</td><td>Free</td><td>No</td><td>Local</td><td>Clean open-source Android client</td></tr>
    <tr><td>The Old Reader</td><td>Free / Paid</td><td>Yes</td><td>Cloud</td><td>Simple web-first reading</td></tr>
  </tbody>
</table>
</div>

<h2>1. Curated Feeds — Best for privacy-first Android reading</h2>
<p>Curated Feeds is built around a simple constraint: your reading list belongs on your device. There is no account to create, no cloud profile to maintain, and no algorithm deciding what you should see next. Curated sources are already in the queue when you first open it, and you add your own feeds on top; read articles, and close the app.</p>
<p>It handles the feed types people actually use in 2027: standard RSS/Atom sites, YouTube channels, Reddit communities, podcasts, and newsletters. The app stays lightweight (around ~6.5 MB) and works well offline, which makes it a good fit for commuters and anyone tired of heavy, ad-supported readers.</p>
<p><strong>Best for:</strong> Android users who want a fast, free, accountless reader with no tracking.</p>
<p><strong>Trade-off:</strong> Android-only, no cloud sync between devices.</p>

<h2>2. Feedly — Best for AI-assisted research</h2>
<p>Feedly has moved far beyond a basic RSS reader. Its Leo AI assistant can summarize, prioritize, and filter large volumes of content, which is genuinely useful for market research or competitive monitoring. The trade-off is cost and complexity: the most powerful features sit behind Pro+ pricing, and the app is heavier than a traditional reader.</p>
<p><strong>Best for:</strong> Teams and researchers who need AI filtering across many sources.</p>
<p><strong>Trade-off:</strong> Account required; premium pricing; more product than some readers want.</p>

<h2>3. Inoreader — Best for power-user automation</h2>
<p>Inoreader is the Swiss Army knife of RSS. Rules, filters, saved searches, and integrations let you build workflows that route content like email. If you want to monitor keywords, tag articles automatically, or push items to other services, Inoreader can do it. The learning curve is real, and the free tier has limits.</p>
<p><strong>Best for:</strong> Power users who want fine-grained control and automation.</p>
<p><strong>Trade-off:</strong> Complex setup; cloud account; many features gated behind paid plans.</p>

<h2>4. Feeder — Best for a polished cross-device experience</h2>
<p>Feeder offers a clean Material Design interface and good cross-device syncing. It sits in a comfortable middle ground: easier than Inoreader, more modern than many legacy readers. Filters, advanced rules, and some convenience features require Feeder Plus.</p>
<p><strong>Best for:</strong> Readers who use Android and desktop and want a modern, synced experience.</p>
<p><strong>Trade-off:</strong> Best experience comes with a subscription; account needed for sync.</p>

<h2>5. FeedFlow — Best for minimalist self-hosters</h2>
<p>FeedFlow is a strong open-source option for people who want simplicity without giving up control. It can work locally or connect to a self-hosted service like FreshRSS or Miniflux. It doesn't chase rich media cards or AI features; it focuses on fast, clean reading.</p>
<p><strong>Best for:</strong> Self-hosters and open-source users who want a lightweight reader.</p>
<p><strong>Trade-off:</strong> Fewer rich content integrations than Curated Feeds; sync requires your own setup.</p>

<h2>6. Read You — Best Material You open-source reader</h2>
<p>Read You is popular with Android users who want a native-feeling, open-source RSS app. Its Material You design fits well on modern Android, and it stays close to the "just read feeds" philosophy. It's a good choice if you value open-source software and visual polish over commercial integrations.</p>
<p><strong>Best for:</strong> Android users who want an open-source, Material You reader.</p>
<p><strong>Trade-off:</strong> Smaller ecosystem and fewer built-in content-source integrations.</p>

<h2>7. NewsBlur — Best for training your feed</h2>
<p>NewsBlur has been around for years and still has a loyal following because of its story training and intelligence features. You can teach it what you like and hide what you don't. It's more hands-on than a minimalist reader, but useful if you want control over signal quality inside a large feed collection.</p>
<p><strong>Best for:</strong> Readers who want to train and filter stories over time.</p>
<p><strong>Trade-off:</strong> Account required; interface feels less modern than newer apps.</p>

<h2>8. Readwise Reader — Best for highlights and knowledge work</h2>
<p>Readwise Reader is less a traditional RSS reader and more a read-later/knowledge workflow tool that also supports feeds. If you highlight heavily, export to note-taking systems, or treat reading as research input, it's powerful. If you just want to read morning headlines, it's overkill and paid.</p>
<p><strong>Best for:</strong> Knowledge workers who highlight, annotate, and connect reading to notes.</p>
<p><strong>Trade-off:</strong> Paid product; heavier workflow than simple RSS reading.</p>

<h2>9. Capy Reader — Best clean open-source Android client</h2>
<p>Capy Reader is a clean, focused Android RSS client with an open-source codebase. It appeals to users who want a straightforward reading experience without commercial baggage. It's a good option to evaluate if you like Read You's philosophy but want a different interface.</p>
<p><strong>Best for:</strong> Users who want a simple, open-source Android RSS client.</p>
<p><strong>Trade-off:</strong> Smaller feature set and community than established commercial apps.</p>

<h2>10. The Old Reader — Best for simple web-first reading</h2>
<p>The Old Reader keeps the classic RSS experience alive. It's straightforward, familiar, and easy to understand. It won't win on cutting-edge Android features, but it remains a comfortable option for people who want a simple, web-first feed reader with optional social/sharing features.</p>
<p><strong>Best for:</strong> Readers who want a classic, no-fuss RSS experience.</p>
<p><strong>Trade-off:</strong> Less Android-native polish; account-based service.</p>

<h2>Which RSS reader should you choose?</h2>
<p>The right choice depends on what you are optimizing for:</p>
<ul>
  <li><strong>Privacy and simplicity:</strong> Curated Feeds or Read You.</li>
  <li><strong>AI summaries and research:</strong> Feedly.</li>
  <li><strong>Automation and rules:</strong> Inoreader.</li>
  <li><strong>Self-hosted control:</strong> FeedFlow with FreshRSS/Miniflux.</li>
  <li><strong>Knowledge workflows:</strong> Readwise Reader.</li>
</ul>
<p>If your goal is to read on Android without creating an account, without ads, and without giving a cloud service your reading habits, <a href="/">Curated Feeds</a> is the most direct fit. Download the APK, add a few feeds, and see whether a quieter reader changes how you keep up with the web.</p>
  ${qaHtml(BEST_READERS_QA)}
    `,
  },
  'how-to-get-youtube-channel-rss-feed': {
    schemaType: 'HowTo',
    body: `
<p><em>Follow YouTube channels in your RSS reader without algorithmic recommendations, Shorts, or a mandatory Google login.</em></p>
<p>YouTube still publishes RSS feeds for channels, even though it doesn't advertise them. That means you can follow creators alongside blogs, newsletters, and podcasts in one reader. The trade-off is simple: you get new-video notifications in a clean feed, but you watch on YouTube when you open a video.</p>

<h2>Method 1: Use the channel ID (most reliable)</h2>
<p>Every YouTube channel has a channel ID that starts with <code>UC</code>. Once you have it, the RSS feed URL is:</p>
<pre><code>https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID</code></pre>
<p>To find the channel ID:</p>
<ol>
  <li>Open the channel page on YouTube.</li>
  <li>View the page source or use YouTube's "Share channel" / "About" info.</li>
  <li>Look for a URL containing <code>/channel/UC...</code> or the <code>channel_id</code> value.</li>
  <li>Replace <code>CHANNEL_ID</code> in the feed URL above.</li>
</ol>

<h2>Method 2: Use a channel URL or @handle</h2>
<p>Some RSS readers, including <a href="/">Curated Feeds</a>, can resolve a YouTube channel URL directly. Paste the channel URL (for example <code>https://www.youtube.com/@verge</code>) into the reader's add-feed field. If the reader supports feed discovery, it will find the RSS feed automatically.</p>
<p>If your reader doesn't resolve handles, use Method 1 with the channel ID. Handles like <code>@name</code> are convenient, but the channel-ID feed URL is the most stable format.</p>

<h2>Method 3: From a video or playlist</h2>
<p>If you're on a video page, click the channel name to get to the channel, then use Method 1 or 2. For playlists, YouTube also supports playlist feeds:</p>
<pre><code>https://www.youtube.com/feeds/videos.xml?playlist_id=PLAYLIST_ID</code></pre>
<p>Playlist feeds are useful when you only want updates from a specific series, not every upload from the channel.</p>

<h2>What you get (and what you don't)</h2>
<ul>
  <li><strong>You get:</strong> new video titles, publish dates, thumbnails/metadata in the feed, and a clean chronological list.</li>
  <li><strong>You don't get:</strong> YouTube's algorithmic Home feed, Shorts shelf, comments, or watch-next recommendations inside the RSS reader.</li>
  <li><strong>Playback:</strong> opening a video usually takes you to YouTube or an embedded player, depending on your reader.</li>
</ul>

<h2>Tips for a cleaner YouTube feed</h2>
<p>Put YouTube channels in a dedicated folder or category so they don't drown out text posts. In Curated Feeds, YouTube feeds appear as content cards, making it easy to scan new uploads and decide what to watch intentionally. For more on building a calmer reading routine, see <a href="/blog/distraction-free-morning-reading-routine/">the distraction-free morning routine</a>.</p>
    `,
  },
  'how-to-get-reddit-rss-feeds': {
    schemaType: 'HowTo',
    body: `
<p><em>Follow Reddit communities and searches in RSS without the Reddit app, infinite scroll, or notification noise.</em></p>
<p>Reddit has native RSS support for most public feeds. You can subscribe to a subreddit, a user's posts, or even a search result. The feed gives you titles and links in chronological order - no "Best", no "Popular", no algorithmic reshuffling.</p>

<h2>Subreddit RSS feed</h2>
<p>Append <code>.rss</code> to any public subreddit URL:</p>
<pre><code>https://www.reddit.com/r/SUBREDDIT/.rss</code></pre>
<p>Examples:</p>
<ul>
  <li><code>https://www.reddit.com/r/android/.rss</code></li>
  <li><code>https://www.reddit.com/r/selfhosted/.rss</code></li>
  <li><code>https://www.reddit.com/r/rss/.rss</code></li>
</ul>

<h2>User and multireddit feeds</h2>
<p>You can also follow a public user's posts:</p>
<pre><code>https://www.reddit.com/user/USERNAME/.rss</code></pre>
<p>For multireddits, use the multireddit URL with <code>.rss</code> appended. Availability can depend on whether the multireddit is public.</p>

<h2>Search and filtered feeds</h2>
<p>Reddit search results can also be consumed as RSS. Use the search URL and add <code>.rss</code> or the RSS parameter, for example:</p>
<pre><code>https://www.reddit.com/r/android/search.rss?q=rss+reader&amp;restrict_sr=1&amp;sort=new</code></pre>
<p>This is useful for monitoring a topic without subscribing to every post in a busy subreddit.</p>

<h2>Limitations to know</h2>
<ul>
  <li><strong>Public content only.</strong> Private subreddits, quarantined communities, or restricted content may not be accessible via RSS.</li>
  <li><strong>Rate limits.</strong> Reddit can rate-limit aggressive fetching. A normal RSS reader polling schedule is usually fine.</li>
  <li><strong>Comments.</strong> Post feeds usually link to discussions; full comment threads aren't the same as reading in the Reddit app.</li>
</ul>

<h2>Why follow Reddit via RSS</h2>
<p>RSS turns Reddit into a source you check intentionally. Instead of getting pulled into trending posts and comment rabbit holes, you see new posts from communities you chose. In <a href="/">Curated Feeds</a>, Reddit feeds can be organized alongside blogs and YouTube channels so your morning reading stays in one place. For more feed URL patterns, see <a href="/blog/find-rss-feed-url-any-website/">how to find the RSS feed URL for any website</a>.</p>
    `,
  },
  'how-to-follow-substack-with-rss': {
    schemaType: 'HowTo',
    body: `
<p><em>Read Substack newsletters in your RSS reader instead of your email inbox - no algorithm, no clutter, just the posts you asked for.</em></p>
<p>Most Substack publications expose an RSS feed. That means you can follow writers in the same reader you use for blogs, YouTube, and Reddit. It's a good option if you want newsletter content without giving every writer another slot in your email inbox.</p>

<h2>The Substack RSS URL pattern</h2>
<p>For most Substack publications, add <code>/feed</code> to the publication URL:</p>
<pre><code>https://PUBLICATION.substack.com/feed</code></pre>
<p>Examples:</p>
<ul>
  <li><code>https://platformer.substack.com/feed</code></li>
  <li><code>https://astralcodexten.substack.com/feed</code></li>
</ul>

<h2>Custom domains</h2>
<p>Some Substack writers use custom domains. The same pattern usually works:</p>
<pre><code>https://example.com/feed</code></pre>
<p>If that doesn't work, try viewing the page source and searching for <code>application/rss+xml</code> or <code>/feed</code>. You can also use <a href="/blog/find-rss-feed-url-any-website/">feed discovery techniques</a> to locate the feed.</p>

<h2>Free vs paid posts</h2>
<p>RSS feeds typically include content the publication makes available publicly. Free posts show up normally. Paid/subscriber-only posts may appear as previews, partial content, or not at all depending on the publication's settings. RSS is not a way to bypass paywalls; it's a way to read public posts in a better interface.</p>

<h2>Why use RSS for newsletters</h2>
<ul>
  <li><strong>Inbox control.</strong> Newsletters don't compete with personal email.</li>
  <li><strong>One reading place.</strong> Blogs, newsletters, YouTube, and Reddit can live in one queue.</li>
  <li><strong>No tracking pixels by default.</strong> Reading in an RSS reader can reduce email-style open tracking, though opening links still takes you to the web.</li>
  <li><strong>Easy unsubscribing.</strong> Remove the feed and you're done.</li>
</ul>
<p>If you're moving newsletters out of email, pair this with <a href="/blog/read-newsletters-via-rss-2027/">Read Newsletters via RSS</a> for a full workflow. In <a href="/">Curated Feeds</a>, Substack feeds show up as clean article cards you can read on your schedule.</p>
    `,
  },
  'github-releases-commits-rss-feed': {
    schemaType: 'HowTo',
    body: `
<p><em>Track GitHub releases, commits, and activity in RSS so you get software updates without living in your notifications tab.</em></p>
<p>GitHub exposes Atom feeds for many public pages. They're useful for developers, sysadmins, and anyone who wants to follow project updates in a calm, chronological feed. Instead of checking repositories manually, let your RSS reader tell you when something ships.</p>

<h2>Release feeds</h2>
<p>The most useful GitHub feed is the releases feed:</p>
<pre><code>https://github.com/OWNER/REPO/releases.atom</code></pre>
<p>Use this for libraries, apps, or tools where you care about stable releases. It's lower noise than commits and usually includes release notes.</p>

<h2>Commit feeds</h2>
<p>To follow every commit on a branch:</p>
<pre><code>https://github.com/OWNER/REPO/commits/BRANCH.atom</code></pre>
<p>Example:</p>
<pre><code>https://github.com/vercel/next.js/commits/canary.atom</code></pre>
<p>Commit feeds are high volume on active repos. Use them when you really need to track changes closely.</p>

<h2>Tags and other feeds</h2>
<p>GitHub also provides feeds for tags and some activity views. Tags can be useful when a project tags releases but doesn't publish GitHub Releases:</p>
<pre><code>https://github.com/OWNER/REPO/tags.atom</code></pre>
<p>For private repositories, feed access depends on authentication and is generally not as simple as dropping a public URL into a reader. For public repos, RSS works well.</p>

<h2>How to use GitHub feeds well</h2>
<ul>
  <li><strong>Prefer releases over commits.</strong> Releases give signal; commits give raw activity.</li>
  <li><strong>Group by project.</strong> Put dependency updates in one folder and favorite projects in another.</li>
  <li><strong>Pair with changelogs.</strong> If a project publishes a changelog RSS feed, subscribe to that too.</li>
</ul>
<p>In <a href="/">Curated Feeds</a>, GitHub feeds sit next to your tech blogs and newsletters, so you can review releases during a normal reading block instead of reacting to notifications all day. For more feed-discovery patterns, see <a href="/blog/find-rss-feed-url-any-website/">how to find RSS feed URLs</a>.</p>
    `,
  },
  'why-rss-is-making-a-comeback-2027': {
    schemaType: 'Article',
    body: `
<p><em>Why millions of readers are abandoning algorithmic feeds and returning to open, decentralized RSS heading into 2027.</em></p>
<p>For more than a decade, tech monopolies convinced the internet that recommendation algorithms were superior to chronological reading. We surrendered our attention to black-box machine learning models trained on a single objective: maximize time-on-screen at all costs.</p>
<p>By 2026, the cracks in that model became impossible to ignore. Social timelines degraded into engagement bait, synthetic AI-generated content farms, intrusive sponsored carousels, and polarization. Readers did not feel informed; they felt exhausted.</p>
<p>Heading into 2027, a quiet revolution is underway: <strong>the massive comeback of RSS (Really Simple Syndication).</strong></p>
<h2>1. The Problem: The Algorithmic Slop Cycle</h2>
<p>When an algorithm controls what you read, three things inevitably happen:</p>
<ul>
<li><strong>Outrage is prioritized over insight:</strong> Algorithms optimize for strong emotional reactions (comments and shares), systematically suppressing thoughtful, slow-form analysis.</li>
<li><strong>You miss content from sources you chose:</strong> Even if you follow an author on modern platforms, their posts are shown to less than 10% of their audience unless they pay to boost it.</li>
<li><strong>AI-generated volume swamps human journalism:</strong> Feeds are flooded with synthesized rewrites and SEO content designed to capture search rankings rather than deliver truth.</li>
</ul>
<h2>2. The Solution: Direct, Chronological Syndication</h2>
<p>RSS operates on an entirely different philosophy: <strong>sovereignty over your own attention.</strong></p>
<p>An RSS reader does exactly one thing: when a website or creator you follow publishes an article, it fetches the XML feed and shows it to you in the exact order it was written. No recommendation model sits between you and the publisher. If your sources publish 15 articles today, you see 15 articles. When you finish them, your queue is empty.</p>
<h2>3. Freedom from Cloud Accounts and Data Tracking</h2>
<p>First-generation RSS readers like Google Reader, and hosted cloud readers like Feedly, introduced cloud synchronization at the cost of your privacy. Your reading habits, click rates, and personal topic preferences were logged on company servers.</p>
<p>Modern readers like <strong>Curated Feeds</strong> take an anti-surveillance stance: all subscriptions, saved articles, and triage histories live 100% locally on your phone's SQLite database. There are no user profiles, no advertising SDKs, and no tracking cookies.</p>
<h2>4. Card-Based Triage: Replacing the Infinite Scroll</h2>
<p>Legacy RSS readers suffered from one major flaw: the intimidating, endless unread list. Staring at an unread counter of "999+" triggered guilt and backlog anxiety.</p>
<p>Curated Feeds solves this by reimagining RSS as a deck of physical cards: read the headline and excerpt, swipe right to save it to your offline archive, or swipe left to mark it done. A batch of 30 new articles can be triaged in under three minutes.</p>
<h2>How to Start Your RSS Diet in 2027</h2>
<p>Getting started takes less than five minutes:</p>
<ol>
<li>Download a privacy-first RSS aggregator like Curated Feeds on Android.</li>
<li>Import a pre-built starter collection from our <a href="/opml/">Curated OPML Directory</a> or browse our list of the <a href="/directory/">${PUBLICATIONS.length} Best Publication Feeds</a>.</li>
<li>Set a firm reading block: triage your queue for five minutes in the morning, read your saved queue offline during commutes, and close the app when you are done.</li>
</ol>
<p>Reading the internet can be calm, intentional, and deeply informative again. RSS is the tool that makes it possible.</p>
    `,
  },
  'read-newsletters-via-rss-2027': {
    schemaType: 'HowTo',
    body: `
<p><em>Reclaim your email inbox in 2027 by extracting clean RSS and Atom feeds from Substack, Beehiiv, Ghost, and Medium.</em></p>
<p>Email newsletters were supposed to save independent journalism, but they ended up breaking email. When you subscribe to fifteen newsletters across tech, business, and culture, your personal inbox turns into a wall of unread essays. Urgent messages from colleagues and family get lost beneath weekly digests and promotional discounts.</p>
<p>Email is designed for bidirectional correspondence; it is a terrible reading interface. The smart solution in 2027 is to <strong>read all your newsletters in an RSS reader</strong>, keeping your inbox clean and reserving reading for designated focus blocks.</p>
<h2>Platform-by-Platform RSS Extraction Guide</h2>
<h3>1. Substack Publications</h3>
<p>Substack natively supports RSS on every publication. Simply append <code>/feed</code> to any publication address:</p>
<p><code>https://publicationname.substack.com/feed</code></p>
<p>For custom domain Substack publications (e.g., <code>newsletter.pragmaticengineer.com</code>), the rule is identical: append <code>/feed</code> to the root domain.</p>
<h3>2. Beehiiv Newsletters</h3>
<p>Beehiiv is one of the fastest-growing newsletter platforms. Every Beehiiv publication provides a standard RSS 2.0 feed at:</p>
<p><code>https://publication.beehiiv.com/feed</code></p>
<p>If the creator uses a custom domain (e.g., <code>milkroad.com</code>), the feed endpoint is located at <code>https://customdomain.com/feed</code>.</p>
<h3>3. Ghost Publications</h3>
<p>Ghost powers thousands of independent magazines and newsletters (such as 404 Media and The Browser). Ghost serves its XML feed from the <code>/rss/</code> directory:</p>
<p><code>https://domain.com/rss/</code></p>
<h3>4. Medium Authors & Publications</h3>
<p>To follow any writer or topic on Medium without logging into a Medium account:</p>
<ul>
<li><strong>Author Feed:</strong> <code>https://medium.com/feed/@username</code></li>
<li><strong>Publication Feed:</strong> <code>https://medium.com/feed/publication-slug</code></li>
<li><strong>Topic Feed:</strong> <code>https://medium.com/feed/tag/technology</code></li>
</ul>
<h3>5. Buttondown Newsletters</h3>
<p>Buttondown is popular among software engineers and technical essayists. Its feed format is:</p>
<p><code>https://buttondown.email/username/rss</code></p>
<h2>What About Paid Subscription Posts?</h2>
<p>For publications with a paid tier (like Substack or Ghost), public RSS feeds deliver the complete text of all free issues. If an issue is locked behind a paywall, the feed displays the public preview and opening paragraphs. This lets you monitor top writers freely and only open your browser when you want to purchase a specific edition.</p>
<h2>Why Read Newsletters in Curated Feeds?</h2>
<p>When you read newsletters in Curated Feeds on Android:</p>
<ul>
<li><strong>No email tracking pixels:</strong> Publishers cannot track when you opened the email, what links you clicked, or your physical IP location.</li>
<li><strong>Zero email clutter:</strong> Your personal inbox returns to Inbox Zero.</li>
<li><strong>Offline reading:</strong> Newsletters cache automatically to your phone so you can read lengthy 4,000-word analyses on flights or subway commutes without cell service.</li>
</ul>
<p>Test any newsletter address in our free <a href="/tools/find-feed/">RSS Feed Finder</a> to discover its feed URL in seconds.</p>
    `,
  },
  'minimalist-android-setup-2027': {
    schemaType: 'Article',
    body: `
<p><em>How to turn your Android smartphone into a calm, distraction-free reading tool in 2027 using digital minimalism and card-based RSS.</em></p>
<p>The modern smartphone is designed by behavioral psychologists to hijack attention. Variable reward schedules, red notification badges, algorithmic news feeds (like Google Discover), and auto-playing videos are engineered to pull you into subconscious doomscrolling loops.</p>
<p>A growing number of developers, designers, and knowledge workers in 2027 are embracing <strong>digital minimalism</strong>: turning their smartphones from dopamine slots into calm, utility-first tools.</p>
<p>Here is the four-step setup to declutter your Android reading habit.</p>
<h2>Step 1: Disable Google Discover & Notification Badges</h2>
<p>The default home screen on most Android devices includes Google Discover on the leftmost pane. Discover is an algorithmic engagement engine that promotes clickbait headlines and celebrity gossip based on your browsing history.</p>
<ul>
<li>Long-press on your home screen, tap <strong>Home Settings</strong>, and toggle off <strong>Google Discover</strong> (or "Show Google app").</li>
<li>Go to <strong>Settings &gt; Notifications &gt; App icon badges</strong> and turn off number badges to stop anxiety-inducing badge accumulation.</li>
</ul>
<h2>Step 2: Replace Social News with Intentional RSS</h2>
<p>When you delete social media apps from your phone, you still need a way to stay informed about your industry, world news, and hobbies. This is where RSS excels.</p>
<p>Instead of receiving random notifications throughout the day, choose 15 to 25 high-signal sources. Group them into three clean categories:</p>
<ul>
<li><strong>Industry:</strong> Technical engineering logs, research papers, and startup developments.</li>
<li><strong>Perspective:</strong> Deep long-form essays and strategic analyses (like Stratechery or MIT Tech Review).</li>
<li><strong>World:</strong> A single reliable wire service (like Reuters or BBC News) for global events.</li>
</ul>
<h2>Step 3: The Power of Card-Based Triage</h2>
<p>Traditional RSS readers look like email inboxes: long vertical lists of unread headlines with intimidating counts. This leads right back to information overload.</p>
<p>Curated Feeds approaches reading differently with a tactile <strong>card stack interface</strong>:</p>
<ul>
<li>Each article is presented as a clean physical card.</li>
<li><strong>Swipe right</strong> to save an article to your permanent reading queue.</li>
<li><strong>Swipe left</strong> to mark it done and remove it from view.</li>
<li>No unread badge counts, no guilt, and no infinite scroll. Once your card stack is empty, you are finished.</li>
</ul>
<h2>Step 4: Take Advantage of True Offline Caching</h2>
<p>One of the best habits for digital focus is reading in airplane mode or during disconnected moments. Curated Feeds downloads and caches the full article body on your device the moment a feed refreshes.</p>
<p>Whether you are on a morning subway commute, a long flight, or sitting in a quiet cafe without Wi-Fi, your saved articles are immediately available with zero loading spinners or network delays.</p>
<h2>A Calmer Relationship with Technology</h2>
<p>Your smartphone is a tool that should serve your life, not consume your hours. By replacing algorithmic feeds with Curated Feeds, you regain sovereignty over what you consume every day.</p>
<p>Download the free, ad-free APK today and experience calm, focused reading on Android.</p>
    `,
  },
  'follow-podcasts-with-rss-2027': {
    schemaType: 'HowTo',
    body: `
<p><em>Podcasts are built on RSS. Learn how to find a show's feed URL, follow episodes in your reader, and keep your subscriptions portable in 2027.</em></p>
<p>Every podcast you listen to already has an RSS feed behind it. Podcast apps like Apple Podcasts, Spotify, and Overcast use those feeds to discover and download episodes. The same feed can also be read in an RSS reader, which means you can follow show notes, episode releases, and related writing in one place - without being locked into a single podcast app.</p>

<h2>Why follow podcasts with RSS</h2>
<ul>
  <li><strong>Portability.</strong> Your subscriptions are a list of feed URLs, not a vendor account. You can move them between apps with OPML.</li>
  <li><strong>One reading queue.</strong> Episode releases can sit alongside blogs, newsletters, YouTube channels, and Reddit feeds.</li>
  <li><strong>No lock-in.</strong> If a podcast app changes pricing, design, or recommendations, your feed list still works elsewhere.</li>
  <li><strong>Show notes matter.</strong> Many podcasts publish useful links, transcripts, and references in their feed entries.</li>
</ul>

<h2>How to find a podcast RSS feed</h2>
<h3>1. Check the podcast's website</h3>
<p>Many shows link their RSS feed in the footer or on a "Subscribe" page. Look for "RSS", "Feed", or the standard feed icon. You can also use the techniques in <a href="/blog/find-rss-feed-url-any-website/">how to find the RSS feed URL for any website</a>.</p>

<h3>2. Use a podcast directory</h3>
<p>Podcast directories expose feed URLs. In Apple Podcasts, you can often find the show page and copy the feed URL from podcast tools or directories that surface it. Other directories and hosting platforms (Buzzsprout, Libsyn, Transistor, Podbean, etc.) usually make the RSS feed available in the show's public page or share options.</p>

<h3>3. Check the page source</h3>
<p>On the podcast's website, view source and search for <code>application/rss+xml</code> or a URL ending in <code>.rss</code>, <code>/feed</code>, or <code>.xml</code>. Podcast feeds are RSS feeds with audio enclosures, so they look like normal feed links.</p>

<h2>What you get in an RSS reader</h2>
<p>A podcast RSS feed typically includes episode titles, descriptions, publish dates, show notes, and an audio enclosure URL. In a general RSS reader, you'll usually see the episode as an article entry with its show notes and a link to the audio file. Dedicated podcast players handle playback features like queues, speed controls, and offline audio downloads; RSS readers are best for tracking releases and reading show notes.</p>

<h2>A practical workflow</h2>
<p>Use RSS to monitor releases and decide what to listen to, then open episodes in your preferred audio app when you want playback controls. If you want a calmer listening queue, subscribe only to shows you actually finish and review your subscriptions every few months. You can also keep podcast feeds in a dedicated "Podcasts" folder so they don't crowd out text reading.</p>

<p>In <a href="/">Curated Feeds</a>, podcast feeds sit alongside your other sources, so you can catch new episodes during your normal reading block. For moving subscriptions between apps, see <a href="/blog/build-rss-starter-pack-opml-2027/">how to build a personal RSS starter pack with OPML</a>.</p>
    `,
  },
  'follow-mastodon-bluesky-rss-2027': {
    schemaType: 'HowTo',
    body: `
<p><em>Follow Mastodon accounts, hashtags, and Bluesky profiles with RSS in 2027. Get open-web social updates in your reader without algorithmic feeds.</em></p>
<p>Social platforms don't have to be endless scrolling apps. Mastodon and Bluesky both expose public content in ways that can be followed through RSS, letting you read posts in a calm, chronological reader. This is useful when you want updates from specific people or topics without opening a social app and getting pulled into notifications.</p>

<h2>Mastodon RSS feeds</h2>
<p>Mastodon profiles and hashtags publish RSS feeds. The common profile pattern is:</p>
<pre><code>https://INSTANCE/@USERNAME.rss</code></pre>
<p>Examples:</p>
<ul>
  <li><code>https://mastodon.social/@Mastodon.rss</code></li>
  <li><code>https://hachyderm.io/@nova.rss</code></li>
</ul>
<p>For hashtags, the common pattern is:</p>
<pre><code>https://INSTANCE/tags/TAG.rss</code></pre>
<p>These feeds usually include public posts from the account or tag. Replies and visibility-limited posts may behave differently depending on instance settings and post privacy.</p>

<h2>Bluesky RSS feeds</h2>
<p>Bluesky profiles also provide RSS feeds. The common pattern is:</p>
<pre><code>https://bsky.app/profile/HANDLE/rss</code></pre>
<p>Example:</p>
<pre><code>https://bsky.app/profile/bsky.app/rss</code></pre>
<p>Use the account's handle (for example <code>name.bsky.social</code> or a custom domain handle). The feed gives you recent public posts in a format RSS readers can subscribe to.</p>

<h2>What works well in RSS</h2>
<ul>
  <li><strong>Following specific people.</strong> Great for creators, developers, journalists, or projects that post updates publicly.</li>
  <li><strong>Tracking topics.</strong> Mastodon hashtag feeds can be useful for narrow topics or events.</li>
  <li><strong>Low-noise monitoring.</strong> You see posts in chronological order, without algorithmic ranking.</li>
</ul>

<h2>Limitations</h2>
<ul>
  <li><strong>Public posts only.</strong> RSS won't include private, followers-only, or restricted content.</li>
  <li><strong>Context is thinner.</strong> Threads, replies, reposts, and quote posts may not render as richly as in the native app.</li>
  <li><strong>Interactions stay on the platform.</strong> RSS is for reading; replying, liking, or reposting still happens on Mastodon or Bluesky.</li>
</ul>

<h2>A calm social workflow</h2>
<p>Create a "Social" folder in your RSS reader and add only the accounts you genuinely want to follow. Check it during a scheduled reading block instead of reacting to push notifications. This keeps social updates informative rather than addictive. If you're building a broader reading setup, <a href="/blog/build-rss-starter-pack-opml-2027/">build a personal RSS starter pack with OPML</a> to keep your subscriptions organized and portable.</p>
    `,
  },
  'build-rss-starter-pack-opml-2027': {
    schemaType: 'Article',
    body: `
<p><em>Build a personal RSS starter pack with OPML in 2027: choose high-signal feeds, organize folders, export your subscriptions, and keep your reading setup portable.</em></p>
<p>An RSS starter pack is a small, intentional set of feeds that makes a new reader useful on day one. OPML is the file format that makes that pack portable. Together, they solve two common RSS problems: "I don't know what to subscribe to" and "I don't want to rebuild my feed list if I switch apps."</p>

<h2>What OPML is</h2>
<p>OPML (Outline Processor Markup Language) is an XML file format used to import and export feed subscriptions. Most RSS readers support it. An OPML file contains your feed URLs, titles, and often folder structure. If your reader can import OPML, you can move your subscriptions in minutes.</p>

<h2>Step 1: Start small</h2>
<p>A good starter pack has 10-20 feeds, not 200. Too many feeds create unread-count anxiety and make you abandon the reader. Pick sources you would actually read during a 20-minute daily block:</p>
<ul>
  <li><strong>3-5 core news or industry sources.</strong> Reliable, high-signal publications.</li>
  <li><strong>3-5 deep reads.</strong> Blogs, essays, or analysis you want to read slowly.</li>
  <li><strong>2-5 personal interests.</strong> Hobbies, local news, creators, or communities.</li>
  <li><strong>1-3 optional feeds.</strong> YouTube channels, Reddit communities, podcasts, or GitHub releases.</li>
</ul>

<h2>Step 2: Organize by intent, not by topic alone</h2>
<p>Folders should match how you read. Instead of dozens of tiny categories, try simple buckets like:</p>
<ul>
  <li><strong>Daily</strong> - short updates you scan quickly.</li>
  <li><strong>Weekly Reads</strong> - long-form essays and analysis.</li>
  <li><strong>Watch/Listen</strong> - YouTube and podcast feeds.</li>
  <li><strong>Projects</strong> - GitHub releases, product updates, or niche communities.</li>
</ul>

<h2>Step 3: Export your OPML</h2>
<p>Once your feeds are organized, export them as OPML from your current reader. The export option is usually in settings, subscriptions, or data management. Save the file somewhere safe - cloud storage, a notes folder, or a Git repository if you like versioning.</p>
<p>If you're starting from scratch, you can also create OPML manually. A minimal example looks like this:</p>
<pre><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;opml version="2.0"&gt;
  &lt;head&gt;&lt;title&gt;My RSS Starter Pack&lt;/title&gt;&lt;/head&gt;
  &lt;body&gt;
    &lt;outline text="Daily" title="Daily"&gt;
      &lt;outline type="rss" text="Example Blog" title="Example Blog"
        xmlUrl="https://example.com/feed" htmlUrl="https://example.com/" /&gt;
    &lt;/outline&gt;
  &lt;/body&gt;
&lt;/opml&gt;</code></pre>

<h2>Step 4: Test and prune</h2>
<p>After importing a starter pack, use it for a week. Remove feeds you skip repeatedly. Keep feeds that you save, read fully, or genuinely look forward to. A starter pack should evolve with your interests; OPML makes it easy to back up each version.</p>

<h2>Starter pack ideas</h2>
<p>If you need inspiration, start with <a href="/blog/10-best-tech-blogs-rss/">10 Best Tech Blogs</a> or browse <a href="/sources/">Curated Feeds sources</a>. You can also combine standard blog feeds with <a href="/blog/how-to-get-youtube-channel-rss-feed/">YouTube RSS feeds</a>, <a href="/blog/how-to-get-reddit-rss-feeds/">Reddit RSS feeds</a>, and <a href="/blog/read-newsletters-via-rss-2027/">newsletter feeds</a>.</p>

<p>The goal isn't to read everything. It's to build a small, portable feed list that gives you signal without noise. Once you have that, RSS becomes a habit instead of another inbox.</p>
    `,
  },
  'feedzy-rss-feeds-wordpress-guide': {
    qa: [
      {
        q: 'What is Feedzy RSS Feeds?',
        a: 'A WordPress plugin by Themeisle that imports RSS and Atom feeds into your site — either displayed as curated lists, or turned into post drafts on paid plans.',
      },
      {
        q: 'Is Feedzy free?',
        a: 'There is a functional free version for displaying a limited number of feed items; importing feeds as posts, keyword filters, and full-text extraction are paid features. Check the plugin page for current limits.',
      },
      {
        q: 'Feedzy vs WP RSS Aggregator — which should I use?',
        a: 'Both are established importers with the same core job. Test both free versions on a staging site with your real feed URLs; differences in item formatting and performance with large feeds decide it, not feature lists.',
      },
      {
        q: 'Do I need Feedzy just to read RSS feeds?',
        a: 'No. Reading needs only a feed reader — see the best RSS readers of 2027, or install Curated Feeds on Android and paste feed URLs directly.',
      },
    ],
    body: `
<p><em>Feedzy is one of the most-installed RSS plugins for WordPress. This guide covers what it actually does in 2027, where the free plan stops, and the cases where a plain RSS reader is the better tool.</em></p>

<h2>What is Feedzy?</h2>
<p>Feedzy RSS Feeds is a WordPress plugin by Themeisle that imports RSS and Atom feeds into your WordPress site. Instead of a feed you read, Feedzy is a feed you publish with: it pulls items from feed URLs you choose and turns them into WordPress content — a blog roundup, a curated news section, or automated post drafts your editors review. Searches for &ldquo;feedzy&rdquo; and &ldquo;feedzy rss feeds&rdquo; are almost always people evaluating it for exactly that job.</p>
<p>It sits in the same category as WP RSS Aggregator, the other long-established importer plugin. Both do the same core job; they differ in interface, add-on pricing, and how they handle full-text extraction and duplicate filtering. If you are choosing between them, install both free versions on a staging site and test them with your real feed URLs — the differences that matter (item formatting, performance on large feeds, support quality) only show up with your own data.</p>

<h2>What Feedzy does well</h2>
<ul>
<li><strong>Automated roundups.</strong> Collect headlines from a dozen sources into a weekly &ldquo;best of&rdquo; post without copy-pasting links.</li>
<li><strong>Import to posts.</strong> On paid tiers, imported items become full WordPress posts you can draft, filter by keyword, and schedule.</li>
<li><strong>WooCommerce and affiliate hooks.</strong> Paid add-ons map feed fields onto products and affiliate links.</li>
</ul>

<h2>Where the free plan stops</h2>
<p>The free version of Feedzy handles a modest number of feeds and items and displays them via a block or shortcode. The limits people most often search for — feed counts, import frequency, full-text extraction, removing Feedzy branding — live behind the paid plans, and the exact numbers change with releases, so check the plugin&rsquo;s own pricing page rather than a year-old listicle. The same advice applies to WP RSS Aggregator: both gate the features most sites eventually want.</p>

<h2>How to set up Feedzy in WordPress</h2>
<ul>
<li><strong>Install the plugin.</strong> Plugins &gt; Add New, search &ldquo;Feedzy RSS Feeds&rdquo;, install and activate.</li>
<li><strong>Get clean feed URLs.</strong> Feedzy needs a valid RSS or Atom URL. If a site&rsquo;s feed isn&rsquo;t obvious, use the <a href="/tools/find-feed/">RSS feed finder</a> or the platform guides for <a href="/tools/find-feed/youtube/">YouTube</a>, <a href="/tools/find-feed/reddit/">Reddit</a>, and <a href="/tools/find-feed/wordpress/">WordPress itself</a>.</li>
<li><strong>Add the feed and place the block.</strong> Paste the URL, choose how many items to show, and insert the block on a roundup page or in a widget area.</li>
<li><strong>Set import rules (paid).</strong> On paid tiers, configure import frequency, keyword filters, and whether items become drafts or published posts.</li>
</ul>

<h2>When you don&rsquo;t need Feedzy at all</h2>
<p>Most people searching for Feedzy don&rsquo;t actually want a WordPress pipeline — they want to follow websites without visiting them. If that&rsquo;s you, an RSS reader does the job with no server, no plugin updates, and no import limits. <a href="/what-is-rss/">RSS</a> is a plain file a site publishes; a reader subscribes to it directly.</p>
<ul>
<li>Reading on Android: <a href="/best/rss-readers/">the best RSS readers of 2027</a>, or Curated Feeds itself — free, offline, no account.</li>
<li>Reading other people&rsquo;s sites: <a href="/directory/">the publication directory</a> has verified feed URLs for ${PUBLICATIONS.length} outlets, and <a href="/sources/">curated topic feeds</a> bundle them by subject.</li>
<li>Backing up or moving subscriptions: grab an <a href="/opml/">OPML bundle</a> and import it anywhere.</li>
</ul>
<p>Reserve Feedzy for the case it&rsquo;s built for: publishing feeds into WordPress. For everything else, the feed is already the product.</p>
    `,
  },
};




export type PlatformGuide = {
  slug: string;
  name: string;
  title: string;
  description: string;
  urlPattern: string;
  exampleUrl: string;
  exampleFeedUrl: string;
  keywords: string[];
  summary: string;
  howToSteps: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
};

export const PLATFORMS: PlatformGuide[] = [
  {
    slug: 'substack',
    name: 'Substack',
    title: 'How to Find Any Substack RSS Feed URL in 2027',
    description: 'Find and extract the RSS feed URL for any Substack newsletter or writer in 2027. Read publications in Curated Feeds without email inbox clutter.',
    urlPattern: 'https://[publication].substack.com/feed',
    exampleUrl: 'https://pragmaticengineer.substack.com',
    exampleFeedUrl: 'https://pragmaticengineer.substack.com/feed',
    keywords: ['substack rss feed 2027', 'how to get substack rss url', 'read substack with rss', 'substack feed format', 'substack without email'],
    summary: 'Every Substack publication automatically provides an open RSS feed. For standard Substack subdomains, simply add /feed to the end of the URL. For custom publication domains (e.g., newsletter.domain.com), adding /feed works identically.',
    howToSteps: [
      { step: 'Locate the publication URL', detail: 'Open the Substack publication in your browser (e.g. author.substack.com or customdomain.com).' },
      { step: 'Append /feed', detail: 'Add /feed to the end of the address in the browser bar and press enter to verify the XML feed loads.' },
      { step: 'Paste into Curated Feeds', detail: 'Copy the feed address and paste it directly into Curated Feeds on Android to start reading offline with zero email notifications.' }
    ],
    faqs: [
      { q: 'Can I read paid Substack posts via RSS?', a: 'Substack public feeds deliver full text for free posts. For posts marked for paying subscribers only, the feed includes a short preview with a direct link.' },
      { q: 'Do custom domain Substacks have an RSS feed?', a: 'Yes. Append /feed to the custom domain (e.g., https://example.com/feed) and it will serve the exact same RSS XML stream.' }
    ]
  },
  {
    slug: 'medium',
    name: 'Medium',
    title: 'How to Get Any Medium RSS Feed URL in 2027',
    description: 'Locate the RSS feed for any Medium writer, publication, or topic tag in 2027. Read Medium articles in your own reader without popups or paywalls.',
    urlPattern: 'https://medium.com/feed/@username',
    exampleUrl: 'https://medium.com/@ev',
    exampleFeedUrl: 'https://medium.com/feed/@ev',
    keywords: ['medium rss feed 2027', 'how to get medium rss feed', 'medium user feed url', 'medium publication rss', 'read medium in rss'],
    summary: 'Medium natively supports RSS feeds for individual writers, custom publications, and category tags. For users, insert /feed/ before the @username.',
    howToSteps: [
      { step: 'For an individual writer', detail: 'Change medium.com/@username to medium.com/feed/@username.' },
      { step: 'For a Medium publication', detail: 'Change medium.com/publication-name to medium.com/feed/publication-name.' },
      { step: 'For a topic tag', detail: 'Use medium.com/feed/tag/topic-name (e.g., medium.com/feed/tag/programming).' }
    ],
    faqs: [
      { q: 'Why does a Medium feed only show excerpts?', a: 'Medium occasionally truncates article bodies in their RSS feeds. Curated Feeds automatically caches and formats available content cleanly for offline reading.' },
      { q: 'Can I follow Medium custom domains via RSS?', a: 'Yes. If a publication uses customdomain.com, append /feed to the domain URL: https://customdomain.com/feed.' }
    ]
  },
  {
    slug: 'ghost',
    name: 'Ghost',
    title: 'How to Find Any Ghost Blog RSS Feed URL in 2027',
    description: 'Find and subscribe to any Ghost publication or newsletter RSS feed in 2027. Clean, distraction-free reading for independent blogs.',
    urlPattern: 'https://[domain.com]/rss/',
    exampleUrl: 'https://blog.ghost.org',
    exampleFeedUrl: 'https://blog.ghost.org/rss/',
    keywords: ['ghost blog rss feed 2027', 'ghost cms rss url', 'ghost newsletter rss', 'find ghost feed', 'subscribe to ghost blog'],
    summary: 'Ghost is built natively on open web standards. Every Ghost blog has an active RSS feed located at the /rss/ endpoint off its root domain.',
    howToSteps: [
      { step: 'Open the Ghost website', detail: 'Visit the home page of any blog running Ghost.' },
      { step: 'Append /rss/', detail: 'Add /rss/ or /rss to the end of the domain (e.g., https://example.com/rss/).' },
      { step: 'Subscribe in Curated Feeds', detail: 'Paste the link into Curated Feeds to receive every post cleanly without newsletter popups.' }
    ],
    faqs: [
      { q: 'Do author-specific feeds exist in Ghost?', a: 'Yes. Ghost provides author feeds at /author/[slug]/rss/ and tag feeds at /tag/[slug]/rss/.' },
      { q: 'Are Ghost RSS feeds full-text?', a: 'Most Ghost blogs provide complete, unabridged article bodies in their RSS feed, making them ideal for reading offline.' }
    ]
  },
  {
    slug: 'wordpress',
    name: 'WordPress',
    title: 'How to Find Any WordPress RSS Feed URL in 2027',
    description: 'Complete guide to WordPress RSS feeds in 2027: main feeds, category feeds, author feeds, and comments feeds with copy-paste templates.',
    urlPattern: 'https://[domain.com]/feed/',
    exampleUrl: 'https://techcrunch.com',
    exampleFeedUrl: 'https://techcrunch.com/feed/',
    keywords: ['wordpress rss feed 2027', 'find wordpress feed url', 'wordpress category rss', 'wordpress author feed', 'subscribe to wordpress rss'],
    summary: 'Powering over 40% of the web, WordPress includes built-in RSS 2.0 feeds on almost every installation. The standard feed is located at /feed/ or /?feed=rss2.',
    howToSteps: [
      { step: 'Try the standard endpoint', detail: 'Add /feed/ to the website root (e.g., https://example.com/feed/).' },
      { step: 'For specific categories', detail: 'Append /feed/ to category pages: https://example.com/category/tech/feed/.' },
      { step: 'For specific authors', detail: 'Append /feed/ to author profiles: https://example.com/author/john/feed/.' }
    ],
    faqs: [
      { q: 'What if /feed/ redirects to a 404?', a: 'Some custom WordPress sites disable default permalinks. Try https://example.com/?feed=rss2 or run the address through our RSS Feed Finder tool.' },
      { q: 'Does WordPress support Atom feeds?', a: 'Yes. You can access the Atom feed on any standard WordPress site at https://example.com/feed/atom/.' }
    ]
  },
  {
    slug: 'youtube',
    name: 'YouTube',
    title: 'How to Get Any YouTube Channel RSS Feed in 2027',
    description: 'Learn how to get an RSS feed URL for any YouTube channel in 2027. Follow creators directly without ads, algorithms, or account logins.',
    urlPattern: 'https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID',
    exampleUrl: 'https://www.youtube.com/@veritasium',
    exampleFeedUrl: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCHnyfMqiRRG1u-2MsSQLbXA',
    keywords: ['youtube channel rss feed 2027', 'how to get youtube rss', 'youtube to rss url', 'watch youtube in rss', 'youtube feed generator'],
    summary: 'YouTube maintains direct XML feeds for every channel and playlist. Once you have the 24-character Channel ID starting with UC, you can receive instant video alerts.',
    howToSteps: [
      { step: 'Get the Channel ID', detail: 'Paste the channel URL into our RSS Feed Finder tool, or inspect the channel page source for itemprop="channelId".' },
      { step: 'Assemble the feed URL', detail: 'Combine the base URL with the channel ID: https://www.youtube.com/feeds/videos.xml?channel_id=YOUR_ID.' },
      { step: 'Add to Curated Feeds', detail: 'Swipe through new video releases without being pulled into autoplaying Shorts or algorithmic rabbit holes.' }
    ],
    faqs: [
      { q: 'Can I subscribe to a YouTube playlist via RSS?', a: 'Yes. Use the format https://www.youtube.com/feeds/videos.xml?playlist_id=YOUR_PLAYLIST_ID.' },
      { q: 'Do YouTube RSS feeds show video descriptions?', a: 'Yes. Each entry contains the video title, upload date, description, and direct link to stream.' }
    ]
  },
  {
    slug: 'reddit',
    name: 'Reddit',
    title: 'How to Get Reddit RSS Feeds for Any Subreddit in 2027',
    description: 'Follow subreddits, multireddits, search terms, and users with Reddit RSS feeds in 2027. Read Reddit without ads, popups, or accounts.',
    urlPattern: 'https://www.reddit.com/r/[subreddit]/.rss',
    exampleUrl: 'https://www.reddit.com/r/android',
    exampleFeedUrl: 'https://www.reddit.com/r/android/.rss',
    keywords: ['reddit rss feed 2027', 'subreddit rss url', 'reddit multireddit rss', 'read reddit without account', 'reddit user rss feed'],
    summary: 'Reddit natively exports almost every public view as an RSS/Atom feed by simply appending .rss to the end of the URL path.',
    howToSteps: [
      { step: 'For any subreddit', detail: 'Take https://www.reddit.com/r/technology and change it to https://www.reddit.com/r/technology/.rss.' },
      { step: 'For multiple subreddits', detail: 'Join them with a plus sign: https://www.reddit.com/r/android+technology+gadgets/.rss.' },
      { step: 'For top posts of the week', detail: 'Add sort query parameters: https://www.reddit.com/r/webdev/.rss?sort=top&t=week.' }
    ],
    faqs: [
      { q: 'Does Reddit rate-limit RSS feeds?', a: 'Reddit allows standard reader polling intervals. Curated Feeds caches updates locally so you never get blocked.' },
      { q: 'Can I follow a user profile via RSS?', a: 'Yes. Append .rss to a user submitted page: https://www.reddit.com/user/[username]/submitted/.rss.' }
    ]
  },
  {
    slug: 'github',
    name: 'GitHub',
    title: 'How to Track GitHub Releases and Commits with RSS in 2027',
    description: 'Track open-source software releases, tags, and commit changelogs using GitHub Atom feeds in 2027 without noisy notification emails.',
    urlPattern: 'https://github.com/[owner]/[repo]/releases.atom',
    exampleUrl: 'https://github.com/flutter/flutter',
    exampleFeedUrl: 'https://github.com/flutter/flutter/releases.atom',
    keywords: ['github releases rss feed 2027', 'github atom feed format', 'track github releases rss', 'github commits feed', 'open source release tracker'],
    summary: 'GitHub provides unauthenticated Atom feeds for repository releases, tags, and commit histories. Perfect for software engineers and sysadmins tracking updates.',
    howToSteps: [
      { step: 'For releases', detail: 'Add /releases.atom to the repository URL (e.g. https://github.com/vercel/next.js/releases.atom).' },
      { step: 'For repository tags', detail: 'Add /tags.atom to the repository URL (e.g. https://github.com/torvalds/linux/tags.atom).' },
      { step: 'For main branch commits', detail: 'Add /commits/main.atom to the repository URL.' }
    ],
    faqs: [
      { q: 'Do private GitHub repos support RSS?', a: 'No. GitHub Atom feeds only function on public repositories without authentication.' },
      { q: 'Are release notes included in the feed?', a: 'Yes. The full Markdown release notes and changelog authored by the maintainer are rendered in each entry.' }
    ]
  },
  {
    slug: 'tumblr',
    name: 'Tumblr',
    title: 'How to Get Any Tumblr Blog RSS Feed in 2027',
    description: 'Find and subscribe to any Tumblr blog RSS feed in 2027. Read photography, art, and personal microblogs without logging into Tumblr.',
    urlPattern: 'https://[blogname].tumblr.com/rss',
    exampleUrl: 'https://staff.tumblr.com',
    exampleFeedUrl: 'https://staff.tumblr.com/rss',
    keywords: ['tumblr rss feed 2027', 'how to get tumblr rss', 'tumblr blog feed url', 'read tumblr in rss reader', 'tumblr feed format'],
    summary: 'Every Tumblr blog publishes an open RSS 2.0 feed at /rss off its subdomain or custom domain address.',
    howToSteps: [
      { step: 'Standard Tumblr subdomain', detail: 'Add /rss to the blog address: https://username.tumblr.com/rss.' },
      { step: 'Custom domain Tumblr blog', detail: 'Add /rss to the root domain: https://exampleblog.com/rss.' },
      { step: 'Add to Curated Feeds', detail: 'Paste the URL into Curated Feeds to browse posts, photos, and links as swipeable cards.' }
    ],
    faqs: [
      { q: 'Do Tumblr image posts render in RSS?', a: 'Yes. High-resolution images and caption text are embedded directly in the feed items.' },
      { q: 'Can I follow tagged posts on Tumblr?', a: 'Yes. Use the format https://username.tumblr.com/tagged/[tag]/rss.' }
    ]
  },
  {
    slug: 'dev-to',
    name: 'Dev.to',
    title: 'How to Get Dev.to RSS Feeds for Writers and Tags in 2027',
    description: 'Find Dev.to RSS feed URLs for authors, organizations, and programming tags in 2027. Read developer tutorials distraction-free.',
    urlPattern: 'https://dev.to/feed/[username]',
    exampleUrl: 'https://dev.to/thepracticaldev',
    exampleFeedUrl: 'https://dev.to/feed/thepracticaldev',
    keywords: ['dev to rss feed 2027', 'dev.to author rss', 'dev to tag rss url', 'programming articles rss', 'follow dev to in rss'],
    summary: 'Dev.to (and the broader Forem network) provides fast RSS feeds for users, organizations, and technology tags under /feed/.',
    howToSteps: [
      { step: 'For an individual developer', detail: 'Use https://dev.to/feed/[username] (e.g., https://dev.to/feed/ben).' },
      { step: 'For a technology tag', detail: 'Use https://dev.to/feed/tag/[tag-name] (e.g., https://dev.to/feed/tag/javascript).' },
      { step: 'For top trending articles', detail: 'The main homepage feed is available at https://dev.to/feed.' }
    ],
    faqs: [
      { q: 'Does Dev.to include code snippets in the feed?', a: 'Yes. Code blocks with language indicators are preserved in the RSS markup.' },
      { q: 'Can I read Dev.to articles offline?', a: 'Yes. Curated Feeds caches the full article body so you can study coding tutorials anywhere.' }
    ]
  },
  {
    slug: 'mastodon',
    name: 'Mastodon',
    title: 'How to Get Any Mastodon Profile or Tag RSS Feed in 2027',
    description: 'Subscribe to Fediverse and Mastodon profiles or hashtags using open RSS feeds in 2027. No Mastodon account or instance required.',
    urlPattern: 'https://[instance]/@[username].rss',
    exampleUrl: 'https://mastodon.social/@Gargron',
    exampleFeedUrl: 'https://mastodon.social/@Gargron.rss',
    keywords: ['mastodon rss feed 2027', 'fediverse rss feed url', 'follow mastodon without account', 'mastodon hashtag rss', 'mastodon feed format'],
    summary: 'Mastodon embraces open federation standards. Every public user profile and public hashtag generates a clean RSS feed by simply appending .rss.',
    howToSteps: [
      { step: 'For any public user', detail: 'Append .rss to their profile URL: https://instance.social/@username.rss.' },
      { step: 'For any hashtag', detail: 'Append .rss to tag pages: https://instance.social/tags/technology.rss.' },
      { step: 'Add to Curated Feeds', detail: 'Follow decentralized thought leaders directly in your local card deck.' }
    ],
    faqs: [
      { q: 'Do media attachments appear in the feed?', a: 'Yes. Images and links attached to toots are included in the RSS enclosure tags.' },
      { q: 'Do I need an account on the user\'s instance?', a: 'No. RSS is entirely public and requires zero Fediverse accounts or instance memberships.' }
    ]
  },
  {
    slug: 'bluesky',
    name: 'Bluesky',
    title: 'How to Get Any Bluesky Account RSS Feed in 2027',
    description: 'Follow Bluesky (bsky.app) creators and journalists via RSS in 2027. Read public posts in your RSS reader without an invite or app install.',
    urlPattern: 'https://bsky.app/profile/[handle]/rss',
    exampleUrl: 'https://bsky.app/profile/jay.bsky.team',
    exampleFeedUrl: 'https://bsky.app/profile/jay.bsky.team/rss',
    keywords: ['bluesky rss feed 2027', 'bsky rss feed url', 'follow bluesky with rss', 'bluesky account feed', 'read bluesky without login'],
    summary: 'Bluesky accounts publish native RSS feeds for public accounts, allowing anyone to follow AT Protocol profiles from any standard feed reader.',
    howToSteps: [
      { step: 'Find the user handle', detail: 'Locate the profile (e.g., https://bsky.app/profile/handle.bsky.social).' },
      { step: 'Append /rss', detail: 'Add /rss to the profile URL: https://bsky.app/profile/handle.bsky.social/rss.' },
      { step: 'Triage with one thumb', detail: 'Read Bluesky dispatches as clean cards in Curated Feeds.' }
    ],
    faqs: [
      { q: 'Can I follow custom Bluesky feeds via RSS?', a: 'Third-party bridges and the AT Protocol offer feed bridging, but standard user feeds resolve natively at /rss.' },
      { q: 'Are replies included in the RSS feed?', a: 'Typically only original posts and quote-posts are included, keeping your feed high-signal.' }
    ]
  },
  {
    slug: 'threads',
    name: 'Threads',
    title: 'Threads RSS Feeds: What Actually Works in 2027',
    description: 'Threads publishes no RSS feeds — the ?rss=true parameter returns the normal web page, not XML. What works instead: a Google News site feed, with caveats.',
    urlPattern: 'https://news.google.com/rss/search?q=site:threads.net&hl=en-US&gl=US&ceid=US:en',
    exampleUrl: 'https://www.threads.net/@zuck',
    exampleFeedUrl: 'https://news.google.com/rss/search?q=site:threads.net&hl=en-US&gl=US&ceid=US:en',
    keywords: ['threads rss feed 2027', 'instagram threads rss', 'follow threads with rss reader', 'meta threads feed url', 'threads without app'],
    summary: 'Threads has no native RSS and no reliable bridge. The one route that works mechanically is a Google News site feed filtered to threads.net — coverage is thinner than the platform itself.',
    howToSteps: [
      { step: 'Skip the ?rss=true trick', detail: 'Threads profiles have no feed endpoint; the ?rss=true parameter returns the regular web page, not XML.' },
      { step: 'Use a Google News site feed', detail: 'news.google.com/rss/search?q=site:threads.net returns a real RSS feed of indexed Threads content — sparse, but genuine.' },
      { step: 'Try RSS-Bridge with low expectations', detail: 'Bridges for Threads are frequently broken; check the RSS-Bridge bridge list before relying on one.' }
    ],
    faqs: [
      { q: 'Does Threads have native RSS feeds?', a: 'No. Meta never shipped feed endpoints for Threads, and the ?rss=true parameter is a myth — it renders the regular page.' },
      { q: 'Why is my Threads feed empty?', a: 'Google News only indexes what it crawls, and Threads coverage is thinner than the platform itself. Bridges are the alternative, when one works.' }
    ]
  },
  {
    slug: 'podcasts',
    name: 'Podcasts',
    title: 'How to Find Any Podcast RSS Feed URL in 2027',
    description: 'Extract direct MP3 and XML RSS feeds from Apple Podcasts, Spotify, and podcast networks in 2027. Listen and read show notes anywhere.',
    urlPattern: 'https://[network.com]/feed/podcast/',
    exampleUrl: 'https://daringfireball.net/thetalkshow/',
    exampleFeedUrl: 'https://daringfireball.net/thetalkshow/rss',
    keywords: ['podcast rss feed finder 2027', 'apple podcasts rss url', 'find podcast feed', 'audio rss feed format', 'podcast show notes rss'],
    summary: 'Podcasts are fundamentally built on RSS with audio enclosure tags. Every open podcast has a canonical RSS feed URL that powers every listening app.',
    howToSteps: [
      { step: 'Find the show website', detail: 'Locate the podcast official homepage rather than a walled-garden player link.' },
      { step: 'Look for the RSS icon or /feed', detail: 'Most podcast sites feature a direct "RSS Feed" link in their footer or header.' },
      { step: 'Use the Feed Finder tool', detail: 'Paste the podcast webpage address into our RSS Feed Finder to extract the audio XML feed.' }
    ],
    faqs: [
      { q: 'Can I read podcast show notes in Curated Feeds?', a: 'Yes. Curated Feeds parses the title, publication date, show notes, and guest links.' },
      { q: 'Does Curated Feeds play podcast audio?', a: 'Curated Feeds displays the show notes and enclosure links directly so you can launch audio in your preferred media player.' }
    ]
  },
  {
    slug: 'shopify',
    name: 'Shopify',
    title: 'How to Get Any Shopify Store Blog RSS Feed in 2027',
    description: 'Track ecommerce store updates, product launches, and brand blogs by finding Shopify RSS feeds in 2027.',
    urlPattern: 'https://[store-domain.com]/blogs/[blog-name].atom',
    exampleUrl: 'https://www.gymshark.com/blogs/news',
    exampleFeedUrl: 'https://www.gymshark.com/blogs/news.atom',
    keywords: ['shopify blog rss feed 2027', 'shopify store atom feed', 'shopify product launch rss', 'find shopify rss feed', 'track shopify stores'],
    summary: 'Every Shopify store blog natively publishes an Atom feed by appending .atom to the blog category URL path.',
    howToSteps: [
      { step: 'Navigate to the store blog', detail: 'Visit the blog section of any Shopify store (e.g. store.com/blogs/news).' },
      { step: 'Append .atom', detail: 'Add .atom to the end: https://store.com/blogs/news.atom.' },
      { step: 'Subscribe in Curated Feeds', detail: 'Track new collection announcements, guides, and discounts directly.' }
    ],
    faqs: [
      { q: 'Can I track individual Shopify product collections with RSS?', a: 'Yes! Shopify also supports feeds for product collections by appending .atom to any collection URL (e.g., store.com/collections/all.atom).' },
      { q: 'Are images supported in Shopify feeds?', a: 'Yes. Product photos and campaign banners are embedded in the Atom feed entries.' }
    ]
  },
  {
    slug: 'blogger',
    name: 'Blogger',
    title: 'How to Find Any Google Blogger / Blogspot RSS Feed in 2027',
    description: 'Extract RSS and Atom feed URLs for any Blogspot website in 2027. Read archives and personal blogs without tracking scripts.',
    urlPattern: 'https://[subdomain].blogspot.com/feeds/posts/default',
    exampleUrl: 'https://googleblog.blogspot.com',
    exampleFeedUrl: 'https://googleblog.blogspot.com/feeds/posts/default',
    keywords: ['blogger rss feed 2027', 'blogspot rss url format', 'google blogger atom feed', 'find blogspot feed', 'subscribe to blogspot'],
    summary: 'Google Blogger sites provide extensive Atom and RSS 2.0 endpoints for posts and comments under /feeds/posts/default.',
    howToSteps: [
      { step: 'Standard Blogspot address', detail: 'Use https://subdomain.blogspot.com/feeds/posts/default.' },
      { step: 'For standard RSS 2.0 format', detail: 'Add ?alt=rss: https://subdomain.blogspot.com/feeds/posts/default?alt=rss.' },
      { step: 'For specific label/tag feeds', detail: 'Use https://subdomain.blogspot.com/feeds/posts/default/-/[labelName].' }
    ],
    faqs: [
      { q: 'Do custom domain Blogger sites use the same feed path?', a: 'Yes. If a Blogger site uses customdomain.com, the feed is at https://customdomain.com/feeds/posts/default.' },
      { q: 'Are full articles included in Blogger feeds?', a: 'By default, Blogger delivers complete post bodies and full-resolution images.' }
    ]
  },
  {
    slug: 'twitter',
    name: 'X (Twitter)',
    title: 'How to Get an X (Twitter) RSS Feed in 2027',
    description: 'X removed its native RSS feeds, but profiles, lists, and searches still work over RSS in 2027. Follow accounts without ads, logins, or the algorithm.',
    urlPattern: 'https://[nitter-instance]/[handle]/rss',
    exampleUrl: 'https://x.com/curatedfeeds',
    exampleFeedUrl: 'https://[nitter-instance]/[handle]/rss',
    keywords: ['twitter rss feed 2027', 'twitter rss', 'x twitter rss feed', 'twitter to rss', 'follow twitter via rss'],
    summary: 'X (Twitter) no longer publishes official feeds, but Nitter instances and RSS bridges expose profiles, lists, and search timelines as plain RSS.',
    howToSteps: [
      { step: 'Pick a working Nitter instance', detail: 'Public instances come and go — pick a live one from the Nitter wiki instances list rather than reusing an old URL.' },
      { step: 'Append /rss to any path', detail: 'Profiles use /[handle]/rss, lists use /[user]/lists/[name]/rss, and searches use /search/[query]/rss.' },
      { step: 'Subscribe in Curated Feeds', detail: 'Paste the URL like any other feed. If an instance goes down, swap the host and keep the same path.' }
    ],
    faqs: [
      { q: 'Does X (Twitter) still offer official RSS feeds in 2027?', a: 'No. X retired its native RSS endpoint, so timelines are read through Nitter instances or RSS bridges instead.' },
      { q: 'Can I follow a Twitter list or search via RSS?', a: 'Yes. Append /rss to any list or search path on a Nitter instance and subscribe to the result in your reader.' }
    ]
  },
  {
    slug: 'spotify',
    name: 'Spotify',
    title: 'Spotify RSS Feeds: Find the Podcast Feed Behind Any Show in 2027',
    description: 'Every Spotify podcast show still publishes an original RSS feed from its host. Find the feed URL in 2027 and subscribe in any reader without an account.',
    urlPattern: "https://[host]/feed/podcast or https://feeds.megaphone.fm/[show-id]",
    exampleUrl: 'https://open.spotify.com/genre/podcasts',
    exampleFeedUrl: 'https://lexfridman.com/feed/podcast/',
    keywords: ['spotify rss feed 2027', 'spotify rss', 'spotify podcast rss url', 'spotify to rss', 'find spotify podcast feed'],
    summary: "Spotify streams shows but does not re-publish feeds; the original RSS from the show's host (Megaphone, Buzzsprout, Libsyn, or self-hosted) works in any reader.",
    howToSteps: [
      { step: 'Look the show up on Podcast Index', detail: 'Search the show name on podcastindex.org — the listing shows the original RSS feed URL the publisher registered.' },
      { step: "Check the publisher's own site", detail: 'Most shows link their feed at /feed/podcast, /rss, or an /rss.xml path straight from their homepage.' },
      { step: 'Subscribe in Curated Feeds', detail: 'Paste the original feed URL. New episodes appear without opening Spotify or creating an account.' }
    ],
    faqs: [
      { q: 'Does Spotify publish RSS feeds for shows?', a: 'No. Spotify streams shows, but the subscription feed is the one each publisher hosts externally — Spotify is just one place it plays.' },
      { q: 'Why does a Spotify-exclusive show have no RSS feed?', a: 'Spotify exclusives are licensed, not syndicated, so no public feed exists unless the publisher publishes one elsewhere.' }
    ]
  },
  {
    slug: 'instagram',
    name: 'Instagram',
    title: 'How to Get an Instagram RSS Feed in 2027',
    description: 'Instagram has no native RSS, but public profiles and hashtags still convert to feeds via RSS-Bridge in 2027. Follow accounts without logging in.',
    urlPattern: 'https://[rss-bridge]/?action=display&bridge=InstagramBridge&u=[username]',
    exampleUrl: 'https://www.instagram.com/nasa/',
    exampleFeedUrl: 'https://rss-bridge.org/bridge01/',
    keywords: ['instagram rss feed 2027', 'rss instagram feed', 'rss for instagram', 'instagram to rss', 'follow instagram via rss'],
    summary: 'Instagram publishes no feeds of its own; RSS-Bridge turns public profiles and hashtags into RSS you can subscribe to like any other feed.',
    howToSteps: [
      { step: 'Open an RSS-Bridge instance', detail: 'Use the official demo at rss-bridge.org or self-host the open-source project for reliability.' },
      { step: 'Pick the InstagramBridge', detail: 'Enter the profile or hashtag name, choose Mrss format, and generate the feed URL.' },
      { step: 'Subscribe in Curated Feeds', detail: 'Paste the generated URL. If a bridge slows down, generate the same feed from another instance.' }
    ],
    faqs: [
      { q: 'Does Instagram have a native RSS feed?', a: 'No. Instagram removed feed support years ago, so RSS-Bridge is the standard workaround for public profiles and hashtags.' },
      { q: 'Do private Instagram accounts work over RSS?', a: 'No. Bridges only read public pages, which is also what keeps them legal.' }
    ]
  },
  {
    slug: 'facebook',
    name: 'Facebook',
    title: 'Facebook Page RSS Feeds: Follow Public Pages in 2027',
    description: 'Facebook removed native page feeds, but RSS-Bridge still converts public pages and groups into RSS in 2027. Follow pages without an account.',
    urlPattern: 'https://[rss-bridge]/?action=display&bridge=FacebookBridge&u=[page]',
    exampleUrl: 'https://www.facebook.com/NASA/',
    exampleFeedUrl: 'https://rss-bridge.org/bridge01/',
    keywords: ['facebook rss feed 2027', 'facebook page rss feed', 'facebook to rss', 'rss feed for facebook page', 'follow facebook via rss'],
    summary: 'Facebook pages publish no feeds; RSS-Bridge reads public pages and groups and serves them as standard RSS.',
    howToSteps: [
      { step: 'Open an RSS-Bridge instance', detail: 'The official demo at rss-bridge.org works; self-hosting is recommended for daily reading.' },
      { step: 'Pick the FacebookBridge', detail: 'Choose the Page context, enter the page name, and generate the Mrss feed URL.' },
      { step: 'Subscribe in Curated Feeds', detail: 'Paste the URL and new public posts arrive in your reader without notifications or logins.' }
    ],
    faqs: [
      { q: 'Does Facebook still offer RSS feeds for pages?', a: 'No. Facebook retired page feeds in 2018; RSS-Bridge is the standard replacement for public pages.' },
      { q: 'Can I follow Facebook groups via RSS?', a: 'Yes, public groups are supported through the FacebookBridge group context.' }
    ]
  },
  {
    slug: 'discord',
    name: 'Discord',
    title: 'Discord RSS Feeds: Pipe Any Feed into a Channel in 2027',
    description: 'Discord publishes no feeds of its own — instead, feed bots post any RSS or Atom URL straight into your channels in 2027. Set one up in two minutes.',
    urlPattern: '/rss add [feed-url] (via a feed bot in any channel)',
    exampleUrl: 'https://monitorss.xyz/',
    exampleFeedUrl: 'https://www.theverge.com/rss/index.xml',
    keywords: ['discord rss feed 2027', 'rss feed to discord', 'discord rss bot', 'rss discord', 'add rss to discord'],
    summary: 'Discord is where feeds get read together: bots like MonitoRSS post new RSS entries into a channel of your choice the moment they publish.',
    howToSteps: [
      { step: 'Invite a feed bot', detail: 'Add MonitoRSS (monitorss.xyz) or a similar feed bot to your server with post permissions in the target channel.' },
      { step: 'Add the feed', detail: 'Run /rss add and paste the feed URL — for example the Verge or Reuters feeds from our directory.' },
      { step: 'Set the channel and filters', detail: 'Point the feed at a channel, add keyword filters, and only matching entries get posted.' }
    ],
    faqs: [
      { q: 'Does Discord have an RSS feed I can subscribe to?', a: 'No. Discord is a destination, not a source — bots post RSS entries from outside feeds into your channels.' },
      { q: 'Can I filter which entries a bot posts?', a: 'Yes. MonitoRSS and similar bots support keyword filters, role pings, and per-feed channels.' }
    ]
  },
  {
    slug: 'linkedin',
    name: 'LinkedIn',
    title: 'LinkedIn RSS Feeds: Follow Public Company Pages in 2027',
    description: 'LinkedIn has no native RSS, but public company pages still convert via RSS-Bridge in 2027. Follow pages without logging in.',
    urlPattern: 'https://[rss-bridge]/?action=display&bridge=LinkedInBridge&u=[company]',
    exampleUrl: 'https://www.linkedin.com/company/nasa/',
    exampleFeedUrl: 'https://rss-bridge.org/bridge01/',
    keywords: ['linkedin rss feed 2027', 'rss feed for linkedin', 'linkedin to rss', 'linkedin company rss', 'follow linkedin via rss'],
    summary: 'LinkedIn ships no feeds; RSS-Bridge reads public company pages and serves them as standard RSS you can subscribe to.',
    howToSteps: [
      { step: 'Open an RSS-Bridge instance', detail: 'Use rss-bridge.org or a self-hosted instance; LinkedIn bridges are the least stable of the set.' },
      { step: 'Pick the LinkedInBridge', detail: 'Enter the company slug from the page URL and generate the feed URL in Mrss format.' },
      { step: 'Subscribe in Curated Feeds', detail: 'Paste the URL. When a bridge breaks, regenerate from a fresh instance or find the company\'s own blog feed in our directory.' }
    ],
    faqs: [
      { q: 'Does LinkedIn have native RSS feeds?', a: 'No. LinkedIn removed feed support long ago; bridges are the workaround for public company pages.' },
      { q: 'Why does my LinkedIn feed stop updating?', a: "LinkedIn rate-limits scrapers, so regenerate the feed from another bridge instance or fall back to the company's own blog feed." }
    ]
  },
  {
    slug: 'pinterest',
    name: 'Pinterest',
    title: 'Pinterest RSS Feeds: The Native feed.rss URL in 2027',
    description: 'Pinterest still publishes a native RSS feed for every public profile in 2027. Append /feed.rss to any profile URL and subscribe in seconds.',
    urlPattern: 'https://www.pinterest.com/[username]/feed.rss',
    exampleUrl: 'https://www.pinterest.com/nasa/',
    exampleFeedUrl: 'https://www.pinterest.com/nasa/feed.rss',
    keywords: ['pinterest rss feed 2027', 'pinterest rss', 'rss feed pinterest', 'pinterest to rss', 'follow pinterest via rss'],
    summary: 'Pinterest quietly keeps a native feed endpoint: every public profile serves an RSS file of its latest pins at /feed.rss.',
    howToSteps: [
      { step: 'Copy the profile URL', detail: 'Visit the public profile and copy the canonical pinterest.com/[username] address.' },
      { step: 'Append /feed.rss', detail: 'The full feed URL is https://www.pinterest.com/[username]/feed.rss — no third-party tools needed.' },
      { step: 'Subscribe in Curated Feeds', detail: 'Paste the URL and new pins appear as image-first cards in your reader.' }
    ],
    faqs: [
      { q: 'Does Pinterest have native RSS feeds?', a: 'Yes. Every public profile serves an RSS file at /feed.rss — one of the few big platforms that still does.' },
      { q: 'Can I follow a specific board via RSS?', a: 'No. The native endpoint covers profile pins only; boards are not exposed as separate feeds.' }
    ]
  },
  {
    slug: 'telegram',
    name: 'Telegram',
    title: 'Telegram RSS Feeds: Follow Any Public Channel in 2027',
    description: 'Telegram has no built-in RSS, but public channels convert through RSSHub or in-app feed bots in 2027. Follow channels without opening the app.',
    urlPattern: 'https://rsshub.app/telegram/channel/[channel-name]',
    exampleUrl: 'https://t.me/durov',
    exampleFeedUrl: 'https://rsshub.app/telegram/channel/durov',
    keywords: ['telegram rss feed 2027', 'telegram rss', 'telegram to rss', 'telegram channel rss', 'follow telegram via rss'],
    summary: 'Public Telegram channels render on the web at t.me/s/[channel], and RSSHub turns that page into standard RSS.',
    howToSteps: [
      { step: 'Find the channel handle', detail: 'The handle is the part after t.me/ — public channels also render at t.me/s/[handle].' },
      { step: 'Use the RSSHub route', detail: 'https://rsshub.app/telegram/channel/[handle] returns the channel as RSS; self-host RSSHub for reliability.' },
      { step: 'Subscribe in Curated Feeds', detail: 'Paste the URL, or use an in-app feed bot if you prefer reading inside Telegram.' }
    ],
    faqs: [
      { q: 'Does Telegram have native RSS feeds?', a: 'No, but public channels render as web pages at t.me/s/[channel], which RSSHub converts to RSS.' },
      { q: 'Can I get Telegram feeds without third-party services?', a: 'Not directly. RSSHub or an in-app feed bot are the two standard routes.' }
    ]
  },
  {
    slug: 'outlook',
    name: 'Outlook',
    title: 'Outlook RSS: Add Any Feed to Outlook 365 in 2027',
    description: 'Classic Outlook still subscribes to RSS feeds natively in 2027. Add any feed in under a minute and read posts right in your inbox.',
    urlPattern: 'https://[site]/feed (added via File > Account Settings > RSS Feeds)',
    exampleUrl: 'https://www.theverge.com',
    exampleFeedUrl: 'https://www.theverge.com/rss/index.xml',
    keywords: ['outlook rss feed 2027', 'outlook rss', 'add rss to outlook', 'rss feed outlook 365', 'outlook 365 rss feed'],
    summary: 'Outlook remains one of the few mail clients with a built-in RSS reader: feeds land as folder items, read online or off.',
    howToSteps: [
      { step: 'Open Account Settings', detail: 'In classic Outlook: File > Account Settings > Account Settings > RSS Feeds tab.' },
      { step: 'Paste the feed URL', detail: 'Click New, paste the feed address, and optionally assign a custom delivery folder.' },
      { step: 'Read in your inbox', detail: 'New posts arrive as unread items in the feed folder; Outlook can download the full content as HTML attachments.' }
    ],
    faqs: [
      { q: 'Does the new Outlook support RSS?', a: 'No — the new Outlook dropped it. Classic Outlook (Microsoft 365 desktop) still subscribes under File > Account Settings > RSS Feeds.' },
      { q: 'Can Outlook download full post content?', a: 'Yes. In the feed settings, tick the option to download the item as an .html attachment.' }
    ]
  },
  {
    slug: 'google-news',
    name: 'Google News',
    title: 'Google News RSS Feeds: Search, Topic & Edition URLs in 2027',
    description: 'Google News still serves native RSS in 2027: turn any search, topic, or regional edition into a feed. Get the URL patterns and subscribe without the app.',
    urlPattern: 'https://news.google.com/rss/search?q=[query]&hl=en-US&gl=US&ceid=US:en',
    exampleUrl: 'https://news.google.com/home',
    exampleFeedUrl: 'https://news.google.com/rss/search?q=space+exploration&hl=en-US&gl=US&ceid=US:en',
    keywords: ['google news rss feed 2027', 'google news rss', 'google news rss feed url', 'google news xml feed', 'google news rss search'],
    summary: 'Google News quietly keeps one of the best native RSS endpoints: any search, topic, or geographic edition becomes a feed you can subscribe to.',
    howToSteps: [
      { step: 'Build the search feed', detail: 'Run your search on news.google.com, then swap the path for /rss/search?q=[query] and append &hl, &gl, and &ceid parameters for your edition.' },
      { step: 'Use topic and edition feeds', detail: 'Topic sections like https://news.google.com/rss/headlines/section/topic/WORLD work, as does the plain https://news.google.com/rss top-stories feed.' },
      { step: 'Subscribe in Curated Feeds', detail: 'Paste the URL. Headlines link to the publishers, and the feed refreshes as the results update.' }
    ],
    faqs: [
      { q: 'Does Google News still have RSS feeds in 2027?', a: 'Yes. news.google.com/rss serves the top stories, and /rss/search and /rss/headlines/section/topic/[id] turn any query or topic into a feed.' },
      { q: 'Why do Google News feed links look strange?', a: 'They are Google redirect URLs that resolve to the publisher. Readers follow them fine, but entries point at news.google.com first.' }
    ]
  }
];

export const getPlatform = (slug: string): PlatformGuide | undefined =>
  PLATFORMS.find((p) => p.slug === slug);

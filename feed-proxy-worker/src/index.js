/**
 * CORS proxy for feed fetching, restricted to the Curated Feeds site.
 *
 * Only GET requests from https://curatedfeeds.web.app are served, so this is
 * not an open proxy. Responses are cached at the edge for 5 minutes, which
 * keeps repeated validations of the same feed cheap.
 */

const ALLOWED_ORIGIN = 'https://curatedfeeds.web.app';

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

export default {
  async fetch(request) {
    const origin = request.headers.get('Origin');
    if (origin !== ALLOWED_ORIGIN) {
      return new Response('Forbidden', { status: 403 });
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors(origin) });
    }

    const url = new URL(request.url);
    const target = url.searchParams.get('url');
    if (request.method !== 'GET' || !target) {
      return new Response('Missing ?url=', { status: 400, headers: cors(origin) });
    }

    let parsed;
    try {
      parsed = new URL(target);
    } catch {
      return new Response('Bad url', { status: 400, headers: cors(origin) });
    }
    if (!/^https?:$/.test(parsed.protocol)) {
      return new Response('Bad protocol', { status: 400, headers: cors(origin) });
    }

    const upstream = await fetch(parsed, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; CuratedFeedsBot/1.0; +https://curatedfeeds.web.app)',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*',
      },
      redirect: 'follow',
      cf: { cacheTtl: 300, cacheEverything: true },
    });

    const headers = new Headers(upstream.headers);
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set(
      'Content-Type',
      upstream.headers.get('Content-Type') || 'application/xml',
    );
    // Proxied XML must be loadable by page JavaScript.
    headers.delete('Content-Security-Policy');
    headers.delete('X-Frame-Options');

    return new Response(upstream.body, { status: upstream.status, headers });
  },
};

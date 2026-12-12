'use client';

import { useState } from 'react';
import { fetchViaProxy } from './FeedFinder';

type CheckStatus = 'pass' | 'warn' | 'fail' | 'info';
type Check = { label: string; status: CheckStatus; detail: string };
type Validation = { feedType: string; items: number; checks: Check[] };

const text = (el: Element | null | undefined) => (el?.textContent ?? '').trim();

const STATUS_MARK: Record<CheckStatus, string> = {
  pass: '✓',
  warn: '⚠',
  fail: '✕',
  info: 'ℹ',
};

function validateFeed(xml: string): Validation {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const err = doc.getElementsByTagName('parsererror')[0];
  if (err) {
    return {
      feedType: 'unknown',
      items: 0,
      checks: [{
        label: 'Well-formed XML',
        status: 'fail',
        detail: `Not well-formed XML: ${text(err).slice(0, 180)}`,
      }],
    };
  }
  const checks: Check[] = [{
    label: 'Well-formed XML',
    status: 'pass',
    detail: 'Parses as XML without errors.',
  }];

  const rss = doc.getElementsByTagName('rss')[0];
  const atom = doc.getElementsByTagName('feed')[0];
  const rdf =
    doc.getElementsByTagName('rdf:RDF')[0] || doc.getElementsByTagName('RDF')[0];

  if (rss) {
    const version = rss.getAttribute('version') || '2.0 (assumed)';
    checks.push({ label: 'Feed format', status: 'pass', detail: `RSS ${version}` });
    const channel = rss.getElementsByTagName('channel')[0];
    if (!channel) {
      checks.push({
        label: 'Channel element',
        status: 'fail',
        detail: 'RSS feeds require a <channel> element inside <rss>.',
      });
      return { feedType: 'RSS', items: 0, checks };
    }
    for (const req of ['title', 'link', 'description']) {
      const el = channel.getElementsByTagName(req)[0];
      checks.push(
        el && text(el)
          ? { label: `channel <${req}>`, status: 'pass', detail: text(el).slice(0, 100) }
          : {
              label: `channel <${req}>`,
              status: 'fail',
              detail: `Required by the RSS 2.0 spec — add <${req}> to the channel.`,
            },
      );
    }
    const items = Array.from(channel.getElementsByTagName('item'));
    checks.push({
      label: 'Items',
      status: items.length ? 'pass' : 'warn',
      detail: `${items.length} item(s)${items.length ? '' : ' — a feed with no items is valid, but there is nothing to read.'}`,
    });
    let missingText = 0;
    let missingLink = 0;
    let badDate = 0;
    for (const item of items) {
      const title = item.getElementsByTagName('title')[0];
      const desc = item.getElementsByTagName('description')[0];
      if (!text(title) && !text(desc)) missingText++;
      if (!text(item.getElementsByTagName('link')[0])) missingLink++;
      const date = item.getElementsByTagName('pubDate')[0];
      if (date && text(date) && Number.isNaN(new Date(text(date)).getTime())) badDate++;
    }
    if (missingText) {
      checks.push({
        label: 'Item titles',
        status: 'fail',
        detail: `${missingText} item(s) have neither <title> nor <description> — the spec requires at least one.`,
      });
    }
    if (missingLink) {
      checks.push({
        label: 'Item links',
        status: 'warn',
        detail: `${missingLink} item(s) have no <link>; readers may show them as dead entries.`,
      });
    }
    if (badDate) {
      checks.push({
        label: 'pubDate format',
        status: 'warn',
        detail: `${badDate} <pubDate> value(s) are not RFC 822 dates (e.g. "Mon, 13 Dec 2026 09:00:00 GMT").`,
      });
    }
    if (!missingText && !missingLink && !badDate) {
      checks.push({
        label: 'Item structure',
        status: 'pass',
        detail: 'All items carry a title, link, and parseable date.',
      });
    }
    const enclosures = channel.getElementsByTagName('enclosure').length;
    const itunes = xml.includes('itunes:');
    if (enclosures || itunes) {
      checks.push({
        label: 'Podcast feed',
        status: 'info',
        detail: `${enclosures} enclosure(s)${itunes ? ' and iTunes tags' : ''} detected — this looks like a podcast feed, and podcast directories require valid RSS.`,
      });
    }
    return { feedType: 'RSS', items: items.length, checks };
  }

  if (atom) {
    checks.push({ label: 'Feed format', status: 'pass', detail: 'Atom' });
    for (const req of ['title', 'id', 'updated']) {
      const el = atom.getElementsByTagName(req)[0];
      checks.push(
        el && text(el)
          ? { label: `feed <${req}>`, status: 'pass', detail: text(el).slice(0, 100) }
          : {
              label: `feed <${req}>`,
              status: 'fail',
              detail: `Required by the Atom spec — add <${req}> to the feed element.`,
            },
      );
    }
    const entries = Array.from(atom.getElementsByTagName('entry'));
    checks.push({
      label: 'Entries',
      status: entries.length ? 'pass' : 'warn',
      detail: `${entries.length} entr${entries.length === 1 ? 'y' : 'ies'} in the feed.`,
    });
    let broken = 0;
    for (const entry of entries) {
      for (const req of ['id', 'title', 'updated']) {
        if (!text(entry.getElementsByTagName(req)[0])) broken++;
      }
    }
    if (broken) {
      checks.push({
        label: 'Entry structure',
        status: 'fail',
        detail: `${broken} missing required element(s) across entries — each entry needs <id>, <title>, and <updated>.`,
      });
    } else {
      checks.push({
        label: 'Entry structure',
        status: 'pass',
        detail: 'All entries carry an id, title, and updated timestamp.',
      });
    }
    return { feedType: 'Atom', items: entries.length, checks };
  }

  if (rdf) {
    const items = rdf.getElementsByTagName('item').length;
    checks.push({
      label: 'Feed format',
      status: 'info',
      detail: `RDF (RSS 1.0) — an older but valid dialect; most readers accept it. ${items} item(s) found.`,
    });
    return { feedType: 'RDF', items, checks };
  }

  return {
    feedType: 'unknown',
    items: 0,
    checks: [
      ...checks,
      {
        label: 'Feed format',
        status: 'fail',
        detail: 'No <rss>, <feed>, or <rdf:RDF> root element found — this does not look like a feed.',
      },
    ],
  };
}

export default function FeedValidator() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<'idle' | 'working' | 'done'>('idle');
  const [result, setResult] = useState<Validation | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const run = async () => {
    const u = url.trim();
    if (!u) return;
    setStatus('working');
    setResult(null);
    setFetchError(null);
    const xml = await fetchViaProxy(u.startsWith('http') ? u : `https://${u}`);
    if (xml == null) {
      setFetchError(
        'Could not fetch the feed through the CORS proxies. That does not mean the feed is invalid — some servers block proxies. Check the URL and try again.',
      );
      setStatus('done');
      return;
    }
    setResult(validateFeed(xml));
    setStatus('done');
  };

  return (
    <div className="feed-validator">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
      >
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste a feed URL — https://example.com/feed.xml"
          aria-label="Feed URL to validate"
        />
        <button type="submit" disabled={status === 'working'}>
          {status === 'working' ? 'Checking…' : 'Validate feed'}
        </button>
      </form>
      <div aria-live="polite">
        {fetchError && <p className="note">{fetchError}</p>}
        {result && (
          <div className="table-wrap">
            <table className="data-table" aria-label={`Validation results for ${url}`}>
              <thead>
                <tr>
                  <th scope="col">Check</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {result.checks.map((check) => (
                  <tr key={check.label}>
                    <td>
                      <strong aria-hidden="true">{STATUS_MARK[check.status]}</strong>{' '}
                      {check.label}
                    </td>
                    <td>{check.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

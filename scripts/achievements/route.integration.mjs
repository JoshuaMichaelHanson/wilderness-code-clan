import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { before, test } from 'node:test'
import { parseArgs } from 'node:util'
import { load } from 'cheerio'

const build = new URL('../../.next/server/app/', import.meta.url)
const snapshot = new URL(
  '../../src/lib/achievements/achievements.public.json',
  import.meta.url,
)
const { records } = JSON.parse(readFileSync(snapshot, 'utf8'))
const { values } = parseArgs({ options: { url: { type: 'string' } } })
const origin = values.url === undefined ? null : releaseOrigin(values.url)

function releaseOrigin(value) {
  const usage =
    'Use --url with an HTTPS site origin or an HTTP localhost origin'
  if (!URL.canParse(value)) throw new Error(usage)
  const url = new URL(value)
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  if (
    !(url.protocol === 'https:' || (loopback && url.protocol === 'http:')) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error(usage)
  }
  return url
}

async function loadPage(path, artifact) {
  if (!origin) {
    try {
      return load(readFileSync(new URL(artifact, build), 'utf8'))
    } catch (error) {
      if (error.code === 'ENOENT') {
        throw new Error(
          'Run npm run build before checking local release artifacts',
        )
      }
      throw error
    }
  }

  const response = await fetch(new URL(path, origin), {
    signal: AbortSignal.timeout(10_000),
    redirect: 'manual',
    headers: { accept: 'text/html', 'cache-control': 'no-cache' },
  })
  assert.equal(response.status, 200, `${path} returned HTTP ${response.status}`)
  assert.match(
    response.headers.get('content-type') ?? '',
    /^text\/html\b/i,
    `${path} should return HTML`,
  )

  const { default: config } = await import('../../next.config.mjs')
  const [siteHeaders] = await config.headers()
  for (const { key, value } of siteHeaders.headers) {
    assert.equal(
      response.headers.get(key),
      value,
      `${path} has an unexpected ${key} header`,
    )
  }
  assert.equal(
    response.headers.has('x-powered-by'),
    false,
    `${path} exposes X-Powered-By`,
  )

  let size = 0
  const chunks = []
  for await (const chunk of response.body) {
    size += chunk.length
    assert.ok(size <= 2 * 1024 * 1024, `${path} exceeded the 2 MiB HTML limit`)
    chunks.push(chunk)
  }
  return load(Buffer.concat(chunks).toString('utf8'))
}

let pages
before(async () => {
  pages = await Promise.all([
    loadPage('/achievements', 'achievements.html'),
    loadPage('/', 'index.html'),
  ])
})

test('release renders the Achievements page with metadata and navigation', () => {
  const [page, home] = pages
  assert.equal(page('title').text(), 'Achievements - Joshua M. Hanson')
  assert.match(
    page('meta[name=description]').attr('content'),
    /The Knowledge Expedition/,
  )
  assert.equal(page('main h1').text().trim(), 'Never stop exploring.')
  assert.equal(page('nav a[href="/achievements"][aria-current=page]').length, 1)
  assert.equal(home('nav a[href="/achievements"]').length, 1)
  assert.equal(home('footer a[href="/achievements"]').length, 1)

  const canonical =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (origin?.protocol === 'https:' ? origin.origin : undefined)
  if (origin && canonical) {
    assert.equal(
      home('link[rel=alternate][type="application/rss+xml"]').attr('href'),
      new URL('/feed.xml', canonical).href,
      'Homepage RSS metadata should use the canonical site URL',
    )
  }
})

test('rendered public records match the local snapshot before hydration', () => {
  const [page] = pages
  const cards = page('#achievement-results li > details > summary').toArray()
  const counted = page('dl[aria-label="Public achievement totals"] dd')
    .toArray()
    .reduce((total, item) => total + Number(page(item).text()), 0)

  assert.equal(
    cards.length,
    records.length,
    'Public gallery count differs from the local snapshot',
  )
  assert.equal(counted, records.length)
  assert.equal(page('fieldset[hidden]').length, 1)
  assert.equal(page('#skill-map-plot').attr('data-motion'), 'off')
  assert.equal(page('button[aria-controls="skill-map-plot"]').length, 0)
  assert.equal(
    page('#trail-guide').length,
    Number(records.some(({ type }) => type === 'teaching')),
  )
  assert.equal(
    page('#learning-trail details > summary').length,
    Number(records.some(({ issuedAt }) => !issuedAt)),
  )

  for (const {
    title,
    issuer,
    issuedAt,
    expiresAt,
    referenceUrl,
    verificationUrl,
    verificationStatus,
  } of records) {
    const issuerLink =
      verificationStatus === 'self-reported' ? undefined : verificationUrl
    const expectedLinks = [
      ...new Set([issuerLink, referenceUrl].filter(Boolean)),
    ]
    const index = cards.findIndex((card) => {
      const summary = page(card)
      const fields = summary.children('span')
      const details = summary.parent('details')
      const links = details
        .find('a[href]')
        .map((_, anchor) => page(anchor).attr('href'))
        .get()
      return (
        fields.eq(1).text() === title &&
        fields.eq(2).text() === issuer &&
        summary.find('time').attr('datetime') === issuedAt &&
        details.children('div').find('time').attr('datetime') === expiresAt &&
        links.length === expectedLinks.length &&
        expectedLinks.every((href) => links.includes(href))
      )
    })
    assert.ok(index >= 0, `Missing or mismatched record ${title} (${issuer})`)
    cards.splice(index, 1)
  }
})

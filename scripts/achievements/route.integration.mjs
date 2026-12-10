import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { load } from 'cheerio'

const build = new URL('../../.next/server/app/', import.meta.url)
const snapshot = new URL(
  '../../src/lib/achievements/achievements.public.json',
  import.meta.url,
)
const { records } = JSON.parse(readFileSync(snapshot, 'utf8'))

test('production build renders the Achievements page with metadata and navigation', () => {
  const page = load(readFileSync(new URL('achievements.html', build), 'utf8'))
  const home = load(readFileSync(new URL('index.html', build), 'utf8'))

  assert.equal(page('title').text(), 'Achievements - Joshua M. Hanson')
  assert.match(
    page('meta[name=description]').attr('content'),
    /The Knowledge Expedition/,
  )
  assert.equal(page('main h1').text().trim(), 'Never stop exploring.')
  assert.equal(page('nav a[href="/achievements"][aria-current=page]').length, 1)
  assert.equal(home('nav a[href="/achievements"]').length, 1)
  assert.equal(home('footer a[href="/achievements"]').length, 1)
})

test('public records and disclosures are rendered in HTML before hydration', () => {
  const page = load(readFileSync(new URL('achievements.html', build), 'utf8'))
  const cards = page('#achievement-results li > details > summary')
  const counted = page('dl[aria-label="Public achievement totals"] dd')
    .toArray()
    .reduce((total, item) => total + Number(page(item).text()), 0)

  assert.equal(cards.length, records.length)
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

  for (const { title, issuedAt } of records) {
    assert.ok(
      cards.toArray().some((card) => page(card).text().includes(title)),
      `Missing record ${title}`,
    )
    if (issuedAt) assert.ok(page(`time[datetime="${issuedAt}"]`).length > 0)
  }
})

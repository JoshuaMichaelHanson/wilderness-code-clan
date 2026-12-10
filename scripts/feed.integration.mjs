import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:net'
import { test } from 'node:test'
import { setTimeout } from 'node:timers/promises'
import { load } from 'cheerio'

test(
  'RSS serves full articles when the proxy forwards HTTPS to Next.js over HTTP',
  { timeout: 30_000 },
  async (t) => {
    const localhost = '127.0.0.1'
    const listener = createServer().listen(0, localhost)
    await once(listener, 'listening')
    const { port } = listener.address()
    await new Promise((resolve) => listener.close(resolve))

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ?? 'https://wilderness-code-clan.com'
    const publicSite = new URL(siteUrl)
    const server = spawn(
      process.execPath,
      [
        'node_modules/next/dist/bin/next',
        'start',
        '-H',
        localhost,
        '-p',
        String(port),
      ],
      {
        env: {
          ...process.env,
          NEXT_PUBLIC_SITE_URL: siteUrl,
          NEXT_TELEMETRY_DISABLED: '1',
        },
        stdio: ['ignore', 'ignore', 'pipe'],
      },
    )
    t.after(() => server.kill())

    let serverErrors = ''
    server.stderr.on('data', (chunk) => {
      serverErrors += chunk
    })

    const origin = `http://${localhost}:${port}`
    let home
    for (let attempt = 0; attempt < 30; attempt++) {
      try {
        home = await fetch(origin, { signal: AbortSignal.timeout(1000) })
        break
      } catch {
        assert.equal(server.exitCode, null, serverErrors)
        await setTimeout(250)
      }
    }
    assert.equal(home?.status, 200, serverErrors)
    const page = load(await home.text())

    const response = await fetch(`${origin}/feed.xml`, {
      headers: {
        'x-forwarded-host': publicSite.host,
        'x-forwarded-port': '443',
        'x-forwarded-proto': 'https',
      },
      signal: AbortSignal.timeout(15_000),
    })
    assert.equal(response.status, 200, serverErrors)
    assert.match(
      response.headers.get('content-type') ?? '',
      /^application\/xml\b/,
    )

    const feedUrl = new URL('/feed.xml', publicSite).href
    assert.equal(
      page('link[rel=alternate][type="application/rss+xml"]').attr('href'),
      feedUrl,
    )

    const rss = load(await response.text(), { xml: true })
    const items = rss('rss > channel > item')
    assert.ok(items.length > 0)
    assert.equal(rss('atom\\:link[rel=self]').attr('href'), feedUrl)
    for (const item of items) {
      const link = new URL(rss(item).children('link').text())
      assert.equal(link.origin, publicSite.origin)
      assert.match(link.pathname, /^\/articles\/[^/]+$/)
      assert.ok(
        rss(item).children('content\\:encoded').text().trim().length > 0,
      )
    }
  },
)

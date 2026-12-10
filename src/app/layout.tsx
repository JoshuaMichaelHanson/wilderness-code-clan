import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

export const metadata: Metadata = {
  title: {
    template: '%s - Joshua M. Hanson',
    default:
      'Joshua M. Hanson - Senior Software Engineer, Father, and Outdoor Enthusiast',
  },
  description:
    'I’m Josh Hanson, a senior software engineer and father based in Rochester, Minnesota. I write about software engineering, life, and the outdoors.',
  alternates: siteUrl
    ? { types: { 'application/rss+xml': new URL('/feed.xml', siteUrl).href } }
    : undefined,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}

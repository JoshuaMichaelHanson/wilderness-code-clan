import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import logoExpressCorsProxy from '@/images/logos/express-cors-proxy.svg'
import logoMiniGrep from '@/images/logos/mini-grep.svg'
import logoNationalParks from '@/images/logos/national-parks.svg'
import logoRustyZipper from '@/images/logos/rusty-zipper.svg'
import logoWildernessWinterWeather from '@/images/logos/wilderness-winter-weather.svg'

const projects = [
  {
    name: 'Rusty Zipper',
    description:
      'Rust CLI + TUI archive tool for zipping and unzipping across zip, tar, tar.gz, tgz, and 7z workflows.',
    link: {
      href: 'https://github.com/JoshuaMichaelHanson/rusty-zipper-v1',
      label: 'github.com',
    },
    logo: logoRustyZipper,
  },
  {
    name: 'Express CORS Proxy',
    description:
      'Secure Node/Express CORS proxy with API-key auth, rate limiting, dynamic routing, and full test coverage.',
    link: {
      href: 'https://github.com/JoshuaMichaelHanson/express-cors-proxy',
      label: 'github.com',
    },
    logo: logoExpressCorsProxy,
  },
  {
    name: 'Wilderness Winter Weather',
    description:
      'Mobile-first winter forecast PWA with Open-Meteo data, Beaufort wind visuals, and offline caching support.',
    link: {
      href: 'https://weather.wilderness-code-clan.com/',
      label: 'Live Site',
    },
    secondaryLink: {
      href: 'https://github.com/JoshuaMichaelHanson/wilderness-winter-weather',
      label: 'GitHub',
    },
    logo: logoWildernessWinterWeather,
  },
  {
    name: 'Mini Grep',
    description:
      'Rust command-line text search utility with case-sensitive and case-insensitive modes for fast file scanning.',
    link: {
      href: 'https://github.com/JoshuaMichaelHanson/mini-grep',
      label: 'github.com',
    },
    logo: logoMiniGrep,
  },
  {
    name: 'National Parks',
    description:
      'React 19 + Vite app that explores park data from the NPS API and maps a path toward richer park trip planning.',
    link: {
      href: 'https://github.com/JoshuaMichaelHanson/national-parks',
      label: 'github.com',
    },
    logo: logoNationalParks,
  },
]

function LinkIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'Projects',
  description: "Things I've been working on when the outdoors is not cooperating.",
}

export default function Projects() {
  return (
    <SimpleLayout
      title="Things I've been working on when the outdoors is not cooperating."
      intro="Over the years I have lost more code than most people will ever write. GitHub has allowed us all to preserve our efforts and here are some of mine. Feel free to clone or make a PR to make any of these projects better."
    >
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <Card as="li" key={project.name}>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <Image
                src={project.logo}
                alt=""
                className="h-8 w-8"
                unoptimized
              />
            </div>
            <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              <Card.Link
                href={project.link.href}
                target="_blank"
                rel="noreferrer"
              >
                {project.name}
              </Card.Link>
            </h2>
            <Card.Description>{project.description}</Card.Description>
            <p className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
              <LinkIcon className="h-6 w-6 flex-none" />
              <span className="ml-2 flex items-center">
                <Link
                  href={project.link.href}
                  className="transition hover:text-teal-500"
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.link.label}
                </Link>
                {'secondaryLink' in project && project.secondaryLink ? (
                  <>
                    <span
                      className="mx-2 text-zinc-300 dark:text-zinc-500"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <Link
                      href={project.secondaryLink.href}
                      className="transition hover:text-teal-500"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.secondaryLink.label}
                    </Link>
                  </>
                ) : null}
              </span>
            </p>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}

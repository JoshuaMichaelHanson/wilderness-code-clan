import clsx from 'clsx'

import {
  achievementTypes,
  getAchievementSections,
  verificationLabels,
} from '@/lib/achievements/presentation'
import type { PublicAchievement } from '@/lib/achievements/projection'

import { AchievementDate, AchievementLinks } from './AchievementCard'
import { CategoryIcon, ChevronIcon } from './ExpeditionArt'

const sectionTitle =
  'text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100'
const disclosure =
  'flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg font-semibold text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal-700 dark:text-teal-300 dark:focus-visible:outline-teal-300 [&::-webkit-details-marker]:hidden'

type Sections = ReturnType<typeof getAchievementSections>

export function AcademicBasecamp({
  institutions,
}: {
  institutions: Sections['institutions']
}) {
  if (institutions.length === 0) return null

  return (
    <section
      id="academic-basecamp"
      aria-labelledby="academic-basecamp-title"
      className="scroll-mt-28"
    >
      <h2 id="academic-basecamp-title" className={sectionTitle}>
        Academic Basecamp
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Degrees and self-reported university coursework.
      </p>
      <div className="mt-5 grid items-start gap-4 sm:grid-cols-2">
        {institutions.map(({ issuer, degrees, courses }) => (
          <article
            key={issuer}
            className={clsx(
              'min-w-0 rounded-2xl border border-t-2 border-zinc-200 p-5 sm:p-6 dark:border-zinc-700',
              {
                'border-t-red-700/70 bg-red-50/30 dark:border-t-red-400/70 dark:bg-red-950/15':
                  issuer === 'Boston University',
                'border-t-violet-700/65 bg-violet-50/40 dark:border-t-violet-400/70 dark:bg-violet-950/20':
                  issuer === 'Winona State University',
              },
            )}
          >
            <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
              <CategoryIcon type="degree" />
              <h3 className="text-sm font-semibold">{issuer}</h3>
            </div>
            {degrees.map((degree) => (
              <div key={degree.id} className="mt-4">
                <p className="text-xl leading-snug font-semibold text-zinc-900 dark:text-zinc-100">
                  {degree.title}
                </p>
                {degree.description && (
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                    {degree.description}
                  </p>
                )}
                {degree.issuedAt && (
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    <AchievementDate value={degree.issuedAt} />
                  </p>
                )}
                <div className="flex flex-wrap gap-x-4 text-sm">
                  <AchievementLinks record={degree} />
                </div>
              </div>
            ))}
            {courses.length > 0 && (
              <details className="group mt-4 border-t border-zinc-200 pt-1 dark:border-zinc-700">
                <summary className={`${disclosure} text-sm`}>
                  <span>
                    {courses.length}{' '}
                    {courses.length === 1
                      ? 'university course'
                      : 'university courses'}
                    <span className="sr-only"> at {issuer}</span>
                  </span>
                  <ChevronIcon className="size-5 shrink-0 group-open:rotate-180" />
                </summary>
                <ul className="divide-y divide-zinc-200 dark:divide-zinc-700">
                  {courses.map((course) => (
                    <li
                      key={course.id}
                      className="py-3 text-sm text-zinc-800 dark:text-zinc-200"
                    >
                      {course.courseCode && (
                        <span className="mr-2 font-mono text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                          {course.courseCode}
                        </span>
                      )}
                      {course.title}
                      {course.sourceTitle &&
                        course.sourceTitle !== course.title && (
                          <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                            Listed as {course.sourceTitle}
                          </p>
                        )}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export function TrailGuide({ teaching }: { teaching: PublicAchievement[] }) {
  if (teaching.length === 0) return null

  return (
    <section
      id="trail-guide"
      aria-labelledby="trail-guide-title"
      className="scroll-mt-28"
    >
      <h2 id="trail-guide-title" className={sectionTitle}>
        Trail Guide
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Teaching and course facilitation.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {teaching.map((record) => (
          <li
            key={record.id}
            className="rounded-2xl border border-zinc-200 p-5 text-sm dark:border-zinc-700"
          >
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              {record.title}
            </h3>
            <p className="mt-1 text-zinc-600 dark:text-zinc-300">
              {record.issuer}
              {record.courseCode && ` · ${record.courseCode}`}
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              {record.issuedAt && (
                <>
                  <AchievementDate value={record.issuedAt} /> ·{' '}
                </>
              )}
              {verificationLabels[record.verificationStatus]}
            </p>
            {record.description && (
              <p className="mt-2 text-zinc-600 dark:text-zinc-300">
                {record.description}
              </p>
            )}
            <div className="flex flex-wrap gap-x-4">
              <AchievementLinks record={record} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function TimelineEntries({ records }: { records: PublicAchievement[] }) {
  return (
    <ul className="divide-y divide-zinc-200 dark:divide-zinc-700">
      {records.map((record) => (
        <li
          key={record.id}
          className="flex flex-wrap justify-between gap-x-4 py-3 text-sm"
        >
          <div>
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              {record.title}
            </span>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              {record.issuer} · {achievementTypes[record.type][0]}
            </p>
          </div>
          {record.issuedAt && record.issuedAt.length > 4 && (
            <span className="text-zinc-600 dark:text-zinc-400">
              <AchievementDate value={record.issuedAt} />
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}

export function LearningTrail({
  years,
  undated,
}: Pick<Sections, 'years' | 'undated'>) {
  if (years.length === 0 && undated.length === 0) return null

  return (
    <section
      id="learning-trail"
      aria-labelledby="learning-trail-title"
      className="scroll-mt-28"
    >
      <h2 id="learning-trail-title" className={sectionTitle}>
        The Learning Trail
      </h2>
      <div className="mt-5 max-w-3xl rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-2 sm:px-6 dark:border-zinc-700 dark:bg-zinc-800/40">
        {years.length > 0 && (
          <ol
            aria-label="Dated records by year"
            className="my-4 space-y-4 border-l border-emerald-700/35 pl-5 dark:border-emerald-400/35"
          >
            {years.map(([year, records]) => (
              <li key={year} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-6 size-2 rounded-full bg-emerald-700 ring-4 ring-zinc-50 dark:bg-emerald-400 dark:ring-zinc-800"
                />
                <h3 className="font-semibold text-emerald-800 dark:text-emerald-300">
                  <time dateTime={year}>{year}</time>
                </h3>
                <TimelineEntries records={records} />
              </li>
            ))}
          </ol>
        )}
        {undated.length > 0 && (
          <details
            className={clsx(
              'group',
              years.length > 0 &&
                'border-t border-zinc-200 pt-1 dark:border-zinc-700',
            )}
          >
            <summary className={`${disclosure} text-sm`}>
              <span>
                Undated records{' '}
                <span className="ml-1 text-zinc-600 dark:text-zinc-400">
                  ({undated.length})
                </span>
              </span>
              <ChevronIcon className="size-5 shrink-0 group-open:rotate-180" />
            </summary>
            <TimelineEntries records={undated} />
          </details>
        )}
      </div>
    </section>
  )
}

export function AchievementSources({
  records,
}: {
  records: PublicAchievement[]
}) {
  const references = new Map(
    records.flatMap(({ referenceUrl, verificationUrl, issuer }) =>
      referenceUrl && referenceUrl !== verificationUrl
        ? [[referenceUrl, issuer] as const]
        : [],
    ),
  )

  return (
    <section
      aria-labelledby="achievement-sources-title"
      className="border-t border-zinc-200 pt-6 text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
    >
      <h2
        id="achievement-sources-title"
        className="font-semibold text-zinc-900 dark:text-zinc-100"
      >
        Sources and freshness
      </h2>
      <p className="mt-2 max-w-2xl">
        This collection is updated by hand. Self-reported entries come from
        supplied records. An issuer link points to the issuer’s credential page.
        Issuer-verified entries have been confirmed against that record.
      </p>
      {references.size > 0 && (
        <ul className="mt-1 flex flex-wrap gap-x-5">
          {[...references].map(([url, issuer]) => (
            <li key={url}>
              <a
                href={url}
                className="inline-flex min-h-11 items-center rounded-sm font-semibold text-teal-800 underline decoration-teal-600/50 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-teal-300 dark:focus-visible:outline-teal-300"
              >
                {issuer} reference
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

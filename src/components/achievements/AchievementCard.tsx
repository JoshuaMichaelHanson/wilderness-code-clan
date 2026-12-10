import clsx from 'clsx'

import {
  achievementSources,
  achievementTypes,
  formatAchievementDate,
  topicName,
  verificationLabels,
} from '@/lib/achievements/presentation'
import type { PublicAchievement } from '@/lib/achievements/projection'

import { CategoryIcon, ChevronIcon } from './ExpeditionArt'

const linkStyle =
  'inline-flex min-h-11 items-center font-semibold text-teal-800 underline decoration-teal-600/50 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-teal-300 dark:focus-visible:outline-teal-300'

export function AchievementLinks({ record }: { record: PublicAchievement }) {
  const issuerLink =
    record.verificationStatus === 'self-reported'
      ? undefined
      : record.verificationUrl

  return (
    <>
      {issuerLink && (
        <a href={issuerLink} className={linkStyle}>
          View issuer record
        </a>
      )}
      {record.referenceUrl && record.referenceUrl !== issuerLink && (
        <a href={record.referenceUrl} className={linkStyle}>
          View source reference
        </a>
      )}
    </>
  )
}

export function AchievementDate({ value }: { value: string }) {
  return <time dateTime={value}>{formatAchievementDate(value)}</time>
}

export function AchievementCard({
  record,
  related,
}: {
  record: PublicAchievement
  related: PublicAchievement[]
}) {
  return (
    <details
      className={clsx(
        'group h-full rounded-2xl border transition-colors',
        record.featured
          ? 'border-emerald-900/15 bg-emerald-50/70 dark:border-emerald-400/25 dark:bg-emerald-950/35'
          : 'border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900',
      )}
    >
      <summary className="relative h-full min-h-44 cursor-pointer list-none rounded-2xl p-4 group-open:h-auto hover:bg-zinc-500/5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal-700 sm:p-5 dark:focus-visible:outline-teal-300 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-3 pr-6">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-900/75 dark:text-emerald-200">
            <CategoryIcon type={record.type} />
          </span>
          <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            {achievementTypes[record.type][0]}
          </span>
        </span>
        <span
          className={clsx(
            'mt-3 block leading-snug font-semibold wrap-break-word text-zinc-900 dark:text-zinc-100',
            record.featured ? 'text-xl' : 'text-base',
          )}
        >
          {record.title}
        </span>
        <span className="mt-1 block text-sm text-zinc-600 dark:text-zinc-300">
          {record.issuer}
        </span>
        <span className="mt-2 flex flex-wrap gap-x-3 text-xs text-zinc-600 dark:text-zinc-400">
          {record.courseCode && <span>{record.courseCode}</span>}
          {record.issuedAt && <AchievementDate value={record.issuedAt} />}
          <span>{verificationLabels[record.verificationStatus]}</span>
        </span>
        <ChevronIcon className="absolute top-5 right-4 size-5 text-zinc-500 group-open:rotate-180 dark:text-zinc-400" />
      </summary>
      <div className="mx-4 space-y-2 border-t border-zinc-200 py-4 text-sm text-zinc-600 sm:mx-5 dark:border-zinc-700 dark:text-zinc-300">
        {record.description && <p>{record.description}</p>}
        <dl className="space-y-2">
          {record.sourceTitle && record.sourceTitle !== record.title && (
            <div>
              <dt className="font-semibold text-zinc-800 dark:text-zinc-200">
                Listed title
              </dt>
              <dd>{record.sourceTitle}</dd>
            </div>
          )}
          <div>
            <dt className="font-semibold text-zinc-800 dark:text-zinc-200">
              Source
            </dt>
            <dd>{achievementSources[record.source]}</dd>
          </div>
          {record.platform && (
            <div>
              <dt className="font-semibold text-zinc-800 dark:text-zinc-200">
                Platform
              </dt>
              <dd>{record.platform}</dd>
            </div>
          )}
          {record.expiresAt && (
            <div>
              <dt className="font-semibold text-zinc-800 dark:text-zinc-200">
                Expires
              </dt>
              <dd>
                <AchievementDate value={record.expiresAt} />
              </dd>
            </div>
          )}
          {record.skills.length > 0 && (
            <div>
              <dt className="font-semibold text-zinc-800 dark:text-zinc-200">
                Topics
              </dt>
              <dd>{[...new Set(record.skills.map(topicName))].join(', ')}</dd>
            </div>
          )}
        </dl>
        {related.length > 0 && (
          <div>
            <p className="font-semibold text-zinc-800 dark:text-zinc-200">
              Related records
            </p>
            <ul className="list-disc pl-4">
              {related.map((entry) => (
                <li key={entry.id}>
                  {entry.title}{' '}
                  <span className="text-xs">
                    ({achievementTypes[entry.type][0]})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {(record.referenceUrl ||
          (record.verificationUrl &&
            record.verificationStatus !== 'self-reported')) && (
          <div className="flex flex-wrap gap-x-4">
            <AchievementLinks record={record} />
          </div>
        )}
      </div>
    </details>
  )
}

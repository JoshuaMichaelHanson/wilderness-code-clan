import {
  achievementTypes,
  getAchievementTypeCounts,
} from '@/lib/achievements/presentation'
import type { PublicAchievement } from '@/lib/achievements/projection'

import { ChevronIcon, MountainIcon, Topography } from './ExpeditionArt'
import styles from './expedition.module.css'

export function ExpeditionHero({ records }: { records: PublicAchievement[] }) {
  const counts = getAchievementTypeCounts(records)

  return (
    <header
      className={`${styles.hero} relative overflow-hidden rounded-3xl border border-emerald-950 px-6 py-9 text-emerald-50 sm:p-12 lg:px-14 lg:py-14`}
    >
      <Topography
        className={`${styles.contours} pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full text-emerald-300 opacity-55 sm:w-[82%] sm:opacity-75`}
      />
      <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-emerald-200 uppercase">
        <MountainIcon className="size-5" />
        The Knowledge Expedition
      </p>
      <h1 className="mt-5 max-w-xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
        Never stop <span className="text-emerald-200">exploring.</span>
      </h1>
      <p className="mt-4 max-w-sm text-base text-emerald-50/85 sm:text-lg">
        Education, engineering, and the pursuit of what comes next.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          href="#skill-map"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-100 px-4 text-sm font-semibold text-emerald-950 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-200"
        >
          Explore the skill map <ChevronIcon className="size-4" />
        </a>
        {records.some(
          ({ type }) => type === 'degree' || type === 'academic-course',
        ) && (
          <a
            href="#academic-basecamp"
            className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-emerald-100 underline decoration-emerald-300/60 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-200"
          >
            Jump to coursework
          </a>
        )}
      </div>
      {counts.length > 0 && (
        <dl
          aria-label="Public achievement totals"
          className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-emerald-100/20 pt-5 sm:mt-10"
        >
          {counts.map(({ id, count }) => (
            <div key={id} className="flex flex-col-reverse gap-0.5">
              <dt className="text-sm text-emerald-100/80">
                {achievementTypes[id][count === 1 ? 0 : 1]}
              </dt>
              <dd className="text-2xl font-semibold text-white tabular-nums">
                {count}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  )
}

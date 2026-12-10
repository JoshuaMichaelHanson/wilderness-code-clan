import { useState, type CSSProperties } from 'react'

import type { getAchievementTopics } from '@/lib/achievements/presentation'

import { MountainIcon } from './ExpeditionArt'
import styles from './expedition.module.css'

const positions = [
  [16, 23],
  [50, 13],
  [84, 23],
  [16, 50],
  [84, 50],
  [16, 77],
  [50, 87],
  [84, 77],
]

export function SkillMap({
  topics,
  activeTopic,
  ready,
  onSelect,
}: {
  topics: ReturnType<typeof getAchievementTopics>
  activeTopic: string
  ready: boolean
  onSelect: (topic: string) => void
}) {
  const [motionEnabled, setMotionEnabled] = useState(true)
  const nodes = topics.slice(0, positions.length)
  const extraTopics = topics.slice(positions.length)

  function topicButton({ id, label, count }: (typeof topics)[number]) {
    return (
      <button
        type="button"
        aria-pressed={activeTopic === id}
        aria-controls="achievement-results"
        disabled={!ready}
        onClick={() => onSelect(id)}
        className="flex min-h-11 w-full items-center justify-between gap-1.5 rounded-xl border border-emerald-900/15 bg-white px-2.5 py-2 text-left text-xs font-semibold text-emerald-950 shadow-sm focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal-700 enabled:cursor-pointer enabled:hover:border-emerald-600 enabled:hover:bg-emerald-50 aria-pressed:border-emerald-700 aria-pressed:bg-emerald-100 sm:gap-2 sm:px-3 sm:text-sm dark:border-emerald-300/20 dark:bg-zinc-800 dark:text-emerald-50 dark:focus-visible:outline-emerald-300 dark:enabled:hover:bg-emerald-950 dark:aria-pressed:border-emerald-400 dark:aria-pressed:bg-emerald-950"
      >
        <span>{label}</span>
        <span className="shrink-0 rounded-full bg-emerald-100 px-2 font-medium text-emerald-900 tabular-nums dark:bg-emerald-900/75 dark:text-emerald-100">
          {count}
          <span className="sr-only"> {count === 1 ? 'record' : 'records'}</span>
        </span>
      </button>
    )
  }

  return (
    <section
      id="skill-map"
      aria-labelledby="skill-map-title"
      className="scroll-mt-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-2">
        <div>
          <h2
            id="skill-map-title"
            className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
          >
            The Skill Map
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Choose a topic to explore related records.
          </p>
        </div>
        {topics.length > 0 && ready && (
          <button
            type="button"
            aria-pressed={motionEnabled}
            aria-controls="skill-map-plot"
            onClick={() => setMotionEnabled((enabled) => !enabled)}
            className="group hidden min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm font-medium text-teal-800 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 motion-safe:md:inline-flex dark:text-teal-300 dark:hover:bg-emerald-950 dark:focus-visible:outline-teal-300"
          >
            Map animation
            <span
              aria-hidden="true"
              className="min-w-9 rounded-full bg-zinc-100 px-2 text-center text-xs font-semibold text-zinc-700 group-aria-pressed:bg-emerald-100 group-aria-pressed:text-emerald-900 dark:bg-zinc-800 dark:text-zinc-200 dark:group-aria-pressed:bg-emerald-900 dark:group-aria-pressed:text-emerald-100"
            >
              {motionEnabled ? 'On' : 'Off'}
            </span>
          </button>
        )}
      </div>

      {topics.length === 0 ? (
        <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
          Topics will appear as records are published.
        </p>
      ) : (
        <div className="mt-5 overflow-hidden rounded-2xl border border-emerald-900/10 bg-emerald-50/65 dark:border-emerald-300/15 dark:bg-emerald-950/25">
          <div
            id="skill-map-plot"
            data-motion={ready && motionEnabled ? 'on' : 'off'}
            className={`${styles.plot} relative p-3 sm:p-4 md:h-80`}
          >
            <div
              aria-hidden="true"
              className={`${styles.map} pointer-events-none absolute inset-0 hidden text-emerald-800/15 md:block dark:text-emerald-200/15`}
            />
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden size-full text-emerald-700/45 md:block dark:text-emerald-400/40"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
            >
              {nodes.map(({ id }, index) => (
                <line
                  key={id}
                  x1="50"
                  y1="50"
                  x2={positions[index][0]}
                  y2={positions[index][1]}
                  stroke="currentColor"
                  strokeDasharray="3 5"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            {nodes.map(({ id }, index) => {
              const [x, y] = positions[index]
              const isVertical = x === 50
              const travel = isVertical ? 0.16 : 0.12
              return (
                <span
                  key={id}
                  aria-hidden="true"
                  className={`${styles.satellite} pointer-events-none absolute hidden size-2 -translate-1/2 rounded-full bg-emerald-600 ring-4 ring-emerald-500/15 md:block dark:bg-emerald-400`}
                  style={
                    {
                      left: `${50 + (x - 50) * 0.58}%`,
                      top: `${50 + (y - 50) * 0.58}%`,
                      '--travel-x': `${(x - 50) * travel}cqw`,
                      '--travel-y': `${(y - 50) * travel}cqh`,
                      '--travel-duration': isVertical ? '5s' : undefined,
                      animationDelay: `${-index * 0.6}s`,
                    } as CSSProperties
                  }
                />
              )
            })}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 hidden size-16 -translate-1/2 place-items-center rounded-full bg-emerald-900 text-emerald-100 ring-8 ring-emerald-800/10 md:grid dark:bg-emerald-900 dark:ring-emerald-300/10"
            >
              <MountainIcon className="size-8" />
            </div>
            <ul
              aria-label="Skill topics"
              className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 md:static"
            >
              {nodes.map((topic, index) => (
                <li
                  key={topic.id}
                  className="md:absolute md:w-[27%] md:max-w-44 md:-translate-1/2"
                  style={{
                    left: `${positions[index][0]}%`,
                    top: `${positions[index][1]}%`,
                  }}
                >
                  {topicButton(topic)}
                </li>
              ))}
            </ul>
          </div>
          {extraTopics.length > 0 && (
            <ul
              aria-label="More skill topics"
              className="grid grid-cols-2 gap-2 border-t border-emerald-900/10 p-3 sm:grid-cols-3 sm:p-4 dark:border-emerald-300/10"
            >
              {extraTopics.map((topic) => (
                <li key={topic.id}>{topicButton(topic)}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}

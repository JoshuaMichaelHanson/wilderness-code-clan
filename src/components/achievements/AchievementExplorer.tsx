'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

import {
  achievementSources,
  achievementTypes,
  emptyFilters,
  filterAchievements,
  getAchievementTopics,
  getAchievementTypeCounts,
  orderAchievements,
} from '@/lib/achievements/presentation'
import type { PublicAchievement } from '@/lib/achievements/projection'

import { AchievementCard } from './AchievementCard'
import { ChevronIcon } from './ExpeditionArt'
import { SkillMap } from './SkillMap'

const controlStyle =
  'min-h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-2.5 text-sm text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:focus-visible:outline-teal-300'

export function AchievementExplorer({
  records,
}: {
  records: PublicAchievement[]
}) {
  const [filters, setFilters] = useState(emptyFilters)
  const [ready, setReady] = useState(false)
  const galleryHeading = useRef<HTMLHeadingElement>(null)
  const searchBox = useRef<HTMLInputElement>(null)

  useEffect(() => setReady(true), [])

  const topics = getAchievementTopics(records)
  const visibleRecords = orderAchievements(filterAchievements(records, filters))
  const byId = new Map(records.map((record) => [record.id, record]))
  const filtersActive = Object.values(filters).some(Boolean)
  const cards = visibleRecords.map((record, index) => (
    <li
      key={record.id}
      className={clsx(
        'h-full min-w-0',
        record.featured && index === 0 && 'lg:col-span-2',
      )}
    >
      <AchievementCard
        record={record}
        related={(record.relatedIds ?? []).flatMap((id) => byId.get(id) ?? [])}
      />
    </li>
  ))
  const previewCount = filtersActive ? cards.length : 8
  const remaining = cards.slice(previewCount)
  const gridStyle =
    'grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-3'
  const facets = [
    {
      key: 'type',
      label: 'Type',
      all: 'All types',
      options: getAchievementTypeCounts(records).map(({ id }) => ({
        id,
        label: achievementTypes[id][1],
      })),
    },
    { key: 'topic', label: 'Topic', all: 'All topics', options: topics },
    {
      key: 'issuer',
      label: 'Issuer',
      all: 'All issuers',
      options: [...new Set(records.map(({ issuer }) => issuer))]
        .sort()
        .map((issuer) => ({ id: issuer, label: issuer })),
    },
    {
      key: 'source',
      label: 'Source',
      all: 'All sources',
      options: [...new Set(records.map(({ source }) => source))]
        .sort()
        .map((source) => ({ id: source, label: achievementSources[source] })),
    },
  ] as const

  function selectTopic(topic: string) {
    setFilters((current) => ({
      ...current,
      topic: current.topic === topic ? '' : topic,
    }))
    galleryHeading.current?.focus()
  }

  function clearFilters() {
    setFilters(emptyFilters)
    searchBox.current?.focus()
  }

  return (
    <>
      <SkillMap
        topics={topics}
        activeTopic={filters.topic}
        ready={ready}
        onSelect={selectTopic}
      />

      <section aria-labelledby="summit-achievements" className="mt-14 sm:mt-18">
        <h2
          id="summit-achievements"
          ref={galleryHeading}
          tabIndex={-1}
          className="scroll-mt-28 rounded-sm text-3xl font-bold tracking-tight text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:text-zinc-100 dark:focus-visible:outline-teal-300"
        >
          Summit Achievements
        </h2>
        <noscript>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Browse all records below. Search and filters require JavaScript.
          </p>
        </noscript>
        <fieldset
          hidden={!ready}
          className="mt-5 min-w-0 rounded-2xl border border-zinc-200 bg-zinc-50 p-3 sm:p-4 dark:border-zinc-700 dark:bg-zinc-800/55"
        >
          <legend className="sr-only">Filter achievements</legend>
          <div className="grid grid-cols-2 gap-x-3 gap-y-3 lg:grid-cols-6">
            <label className="col-span-2 min-w-0 text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Search
              <input
                ref={searchBox}
                type="search"
                placeholder="Title or course code"
                className={`${controlStyle} mt-1`}
                value={filters.query}
                onChange={(event) =>
                  setFilters({ ...filters, query: event.target.value })
                }
              />
            </label>
            {facets.map(({ key, label, all, options }) => (
              <label
                key={key}
                className="min-w-0 text-sm font-medium text-zinc-700 dark:text-zinc-200"
              >
                {label}
                <select
                  className={`${controlStyle} mt-1`}
                  value={filters[key]}
                  onChange={(event) =>
                    setFilters({ ...filters, [key]: event.target.value })
                  }
                >
                  <option value="">{all}</option>
                  {options.map(({ id, label }) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-3 flex min-h-11 flex-wrap items-center justify-between gap-x-4">
          <p role="status" className="text-sm text-zinc-600 dark:text-zinc-400">
            {filtersActive && `Showing ${visibleRecords.length} of `}
            {records.length} public{' '}
            {records.length === 1 ? 'record' : 'records'}
          </p>
          {filtersActive && (
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-11 cursor-pointer rounded-lg px-2 text-sm font-semibold text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-teal-300 dark:focus-visible:outline-teal-300"
            >
              Clear filters
            </button>
          )}
        </div>

        <div id="achievement-results">
          {visibleRecords.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-zinc-300 px-5 py-7 text-sm text-zinc-600 dark:border-zinc-600 dark:text-zinc-300">
              {records.length > 0
                ? 'No records match these filters.'
                : 'Public records will appear here once published.'}
            </p>
          ) : (
            <>
              <ul className={gridStyle}>{cards.slice(0, previewCount)}</ul>
              {remaining.length > 0 && (
                <details className="group/more mt-3">
                  <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-lg px-2 text-sm font-semibold text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal-700 dark:text-teal-300 dark:focus-visible:outline-teal-300 [&::-webkit-details-marker]:hidden">
                    Browse {remaining.length} more{' '}
                    {remaining.length === 1 ? 'record' : 'records'}
                    <ChevronIcon className="size-4 group-open/more:rotate-180" />
                  </summary>
                  <ul className={`${gridStyle} mt-3`}>{remaining}</ul>
                </details>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}

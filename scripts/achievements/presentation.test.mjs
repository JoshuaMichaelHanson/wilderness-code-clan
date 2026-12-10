import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import {
  emptyFilters,
  filterAchievements,
  formatAchievementDate,
  getAchievementSections,
  getAchievementTopics,
  getAchievementTypeCounts,
  orderAchievements,
} from '../../src/lib/achievements/presentation.ts'
import { projectPublicAchievements } from '../../src/lib/achievements/projection.ts'

const publicRecords = projectPublicAchievements([
  JSON.parse(
    readFileSync(
      new URL(
        '../../src/lib/achievements/achievements.public.json',
        import.meta.url,
      ),
      'utf8',
    ),
  ),
]).records

const record = (id, overrides = {}) => ({
  id,
  title: 'Example credential',
  issuer: 'Example University',
  source: 'manual',
  type: 'degree',
  skills: [],
  featured: false,
  publication: 'public',
  verificationStatus: 'self-reported',
  sourceRef: 'owner-provided',
  ...overrides,
})

test('filters combine across title and course-code search, type, topic, issuer, and source', () => {
  const filters = {
    query: 'cs 399 Data Structures',
    type: 'academic-course',
    topic: 'computer-science',
    issuer: 'Winona State University',
    source: 'linkedin',
  }
  const matching = filterAchievements(publicRecords, filters)
  assert.deepEqual(
    matching.map(({ id }) => id),
    ['wsu-cs-399-data-structures-i', 'wsu-cs-399-data-structures-ii'],
  )
  assert.deepEqual(
    filterAchievements(publicRecords, {
      ...filters,
      issuer: 'Boston University',
    }),
    [],
  )
  assert.deepEqual(
    filterAchievements(publicRecords, { ...filters, source: 'academic' }),
    [],
  )
  assert.deepEqual(
    filterAchievements(publicRecords, emptyFilters),
    publicRecords,
  )
})

test('map counts deduplicate AI and agent tags and include automation when present', () => {
  const records = [
    record('one', { skills: ['agents', 'ai', 'automation'] }),
    record('two', { skills: ['ai'] }),
  ]
  assert.deepEqual(getAchievementTopics(records), [
    { id: 'ai', label: 'AI & agents', count: 2 },
    { id: 'automation', label: 'Automation', count: 1 },
  ])
  assert.equal(
    filterAchievements(records, { ...emptyFilters, topic: 'ai' }).length,
    2,
  )
  assert.deepEqual(getAchievementTypeCounts(records), [
    { id: 'degree', count: 2 },
  ])
})

test('featured gallery entries lead and timeline keeps partial dates and undated records distinct', () => {
  const records = [
    record('unknown', { featured: true }),
    record('old', { issuedAt: '2023' }),
    record('month', { issuedAt: '2024-02' }),
    record('day', { issuedAt: '2024-03-02' }),
  ]
  assert.deepEqual(
    orderAchievements(records).map(({ id }) => id),
    ['unknown', 'day', 'month', 'old'],
  )
  const { years, undated } = getAchievementSections(records)
  assert.deepEqual(
    years.map(([year, entries]) => [year, entries.map(({ id }) => id)]),
    [
      ['2024', ['day', 'month']],
      ['2023', ['old']],
    ],
  )
  assert.deepEqual(
    undated.map(({ id }) => id),
    ['unknown'],
  )
  assert.deepEqual(
    records.slice(1).map(({ issuedAt }) => formatAchievementDate(issuedAt)),
    ['2023', 'February 2024', 'March 2, 2024'],
  )
})

test('approved teaching is grouped separately from coursework', () => {
  const teaching = record('teaching', { type: 'teaching' })
  const course = record('course', { type: 'academic-course' })
  const staged = record('staged', {
    type: 'teaching',
    publication: 'review-required',
  })
  const { records } = projectPublicAchievements([
    { schemaVersion: 1, records: [teaching, course, staged] },
  ])
  const sections = getAchievementSections(records)
  assert.deepEqual(
    sections.teaching.map(({ id }) => id),
    ['teaching'],
  )
  assert.deepEqual(
    sections.institutions[0].courses.map(({ id }) => id),
    ['course'],
  )
  assert.deepEqual(
    getAchievementSections(records.filter(({ id }) => id === 'course'))
      .teaching,
    [],
  )
})

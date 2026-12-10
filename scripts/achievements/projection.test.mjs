import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { projectPublicAchievements } from '../../src/lib/achievements/projection.ts'

const record = (id, overrides = {}) => ({
  id,
  title: 'Sample coursework',
  issuer: 'Example University',
  source: 'manual',
  type: 'academic-course',
  skills: ['networking', 'data'],
  featured: false,
  publication: 'public',
  verificationStatus: 'self-reported',
  sourceRef: 'owner-provided',
  ...overrides,
})

const envelope = (...records) => ({ schemaVersion: 1, records })

test('exports only allowlisted fields and public relationships in stable order', () => {
  const first = record('first', {
    sourceTitle: 'Spec Topic / Data',
    relatedIds: ['second', 'pending', 'missing', 'first', 'second'],
    providerCredentialId: 'internal-id',
    sourceMetadata: { location: 'private field' },
  })
  const second = record('second')
  const pending = record('pending', {
    publication: 'review-required',
    title: 'Private coursework',
    verificationUrl: 'https://example.invalid/private',
  })

  const snapshot = projectPublicAchievements([
    envelope(second, pending),
    envelope(first),
  ])
  const exported = JSON.stringify(snapshot)
  assert.deepEqual(
    snapshot.records.map(({ id }) => id),
    ['first', 'second'],
  )
  assert.deepEqual(snapshot.records[0].relatedIds, ['second'])
  assert.deepEqual(snapshot.records[0].skills, ['data', 'networking'])
  assert.equal(snapshot.records[0].sourceTitle, 'Spec Topic / Data')
  assert.doesNotMatch(
    exported,
    /pending|Private coursework|example\.invalid|internal-id|sourceMetadata/,
  )
  assert.equal(
    exported,
    JSON.stringify(
      projectPublicAchievements([envelope(first, second, pending)]),
    ),
  )
})

test('applies approval and revocation on each export without merging course codes', () => {
  const course = record('course-a', { courseCode: 'CS 399' })
  const stagedCourse = record('course-b', {
    courseCode: 'CS 399',
    publication: 'review-required',
  })
  const approvedCourse = { ...stagedCourse, publication: 'public' }
  const ids = (...records) =>
    projectPublicAchievements([envelope(...records)]).records.map(
      ({ id }) => id,
    )

  assert.deepEqual(ids(course, stagedCourse), ['course-a'])
  assert.deepEqual(ids(course, approvedCourse), ['course-a', 'course-b'])
  assert.deepEqual(ids(course, stagedCourse), ['course-a'])
})

test('rejects missing or malformed publication states, duplicate IDs and unknown schema versions', () => {
  for (const publication of [undefined, null, true, 'approved']) {
    assert.throws(
      () =>
        projectPublicAchievements([
          envelope(record('course', { publication })),
        ]),
      /Input 1, record 1\. Invalid publication/,
    )
  }
  assert.throws(
    () =>
      projectPublicAchievements([
        envelope(record('course')),
        envelope(record('course', { publication: 'review-required' })),
      ]),
    /Input 2, record 1\. Duplicate id/,
  )
  assert.throws(
    () => projectPublicAchievements([{ schemaVersion: 2, records: [] }]),
    /schemaVersion 1/,
  )
})

test('preserves date precision and rejects impossible calendar dates', () => {
  const dates = ['2024', '2024-02', '2024-02-29', undefined]
  for (const issuedAt of dates) {
    const { records } = projectPublicAchievements([
      envelope(record('course', { issuedAt })),
    ])
    assert.equal(records[0].issuedAt, issuedAt)
  }
  for (const expiresAt of [
    '2023-02-29',
    '2024-04-31',
    '2024-13',
    '2024-2',
    '2024-02-29T00:00:00Z',
  ]) {
    assert.throws(
      () =>
        projectPublicAchievements([envelope(record('course', { expiresAt }))]),
      /Invalid expiresAt/,
    )
  }
})

test('validates URL purpose and does not infer issuer verification', () => {
  const referenceUrl = 'https://www.bu.edu/csmet/profile/example/'
  const { records } = projectPublicAchievements([
    envelope(record('course', { referenceUrl })),
  ])
  assert.equal(records[0].referenceUrl, referenceUrl)
  assert.equal(records[0].verificationStatus, 'self-reported')
  assert.throws(
    () =>
      projectPublicAchievements([
        envelope(
          record('course', {
            referenceUrl,
            verificationStatus: 'issuer-verified',
          }),
        ),
      ]),
    /Invalid verificationUrl/,
  )

  const invalidUrls = [
    'javascript:alert(1)',
    'http://www.bu.edu/csmet/profile/example/',
    'https://127.0.0.1/csmet/profile/example/',
    'https://www.bu.edu.other.invalid/csmet/profile/example/',
    'https://user@www.bu.edu/csmet/profile/example/',
    'https://www.bu.edu:8443/csmet/profile/example/',
    'https://www.bu.edu/csmet/profile/example/?redirect=private',
    'https://www.bu.edu/private',
  ]
  for (const referenceUrl of invalidUrls) {
    assert.throws(
      () =>
        projectPublicAchievements([
          envelope(record('course', { referenceUrl })),
        ]),
      /Invalid referenceUrl/,
    )
  }
  assert.throws(
    () =>
      projectPublicAchievements([
        envelope(record('course', { imageUrl: referenceUrl })),
      ]),
    /Invalid imageUrl/,
  )
  assert.throws(
    () =>
      projectPublicAchievements([
        envelope(record('course', { title: '<em>Title</em>' })),
      ]),
    /Invalid title/,
  )
})

test('checked-in snapshot is already a deterministic public projection', () => {
  const snapshot = JSON.parse(
    readFileSync(
      new URL(
        '../../src/lib/achievements/achievements.public.json',
        import.meta.url,
      ),
      'utf8',
    ),
  )
  assert.deepEqual(
    JSON.parse(JSON.stringify(projectPublicAchievements([snapshot]))),
    snapshot,
  )
})

import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  projectPublicAchievements,
  stageManualAchievements,
} from '../../src/lib/achievements/projection.ts'

const manifest = (...records) => ({ schemaVersion: 1, records })

const badge = (id, overrides = {}) => ({
  id,
  title: 'Sample badge',
  issuer: 'Example University',
  source: 'credly',
  platform: 'Credly',
  type: 'badge',
  skills: ['data'],
  sourceRef: 'owner-provided-share-link',
  ...overrides,
})

test('offline staging defaults to review and strips fields outside the contract', () => {
  const staged = stageManualAchievements([
    manifest(
      badge('sample', {
        publication: 'public',
        providerMetadata: 'private data',
        issuedAt: '2024-02',
      }),
    ),
  ])
  assert.equal(staged.records[0].publication, 'review-required')
  assert.equal(staged.records[0].featured, false)
  assert.equal(staged.records[0].verificationStatus, 'self-reported')
  assert.equal(staged.records[0].issuedAt, '2024-02')
  assert.doesNotMatch(JSON.stringify(staged), /providerMetadata|private data/)
  assert.deepEqual(projectPublicAchievements([staged]).records, [])
})

test('explicit approval keeps an earned badge link and a separate self-reported course certificate', () => {
  const credly = 'https://www.credly.com/users/example.user/badges/credly'
  const share = 'https://www.credly.com/badges/sample-earned-badge/public_url'
  const pluralsight = 'https://app.pluralsight.com/profile/Example_User'
  const staged = stageManualAchievements([
    manifest(
      badge('sample-badge', {
        referenceUrl: credly,
        verificationUrl: share,
        verificationStatus: 'issuer-link',
      }),
    ),
    manifest(
      badge('sample-course', {
        source: 'pluralsight',
        platform: undefined,
        issuer: 'Pluralsight',
        type: 'course-certificate',
        referenceUrl: pluralsight,
      }),
    ),
  ])

  const { records } = projectPublicAchievements([
    {
      ...staged,
      records: staged.records.map((record) => ({
        ...record,
        publication: 'public',
      })),
    },
  ])
  assert.deepEqual(
    records.map(({ type }) => type),
    ['badge', 'course-certificate'],
  )
  assert.equal(records[0].verificationUrl, share)
  assert.equal(records[0].referenceUrl, credly)
  assert.equal(records[0].verificationStatus, 'issuer-link')
  assert.equal(records[1].referenceUrl, pluralsight)
  assert.equal(records[1].verificationUrl, undefined)
  assert.equal(records[1].verificationStatus, 'self-reported')
})

test('staging and export reject duplicate Credly credential URLs across share-link variants', () => {
  const records = [
    badge('first', {
      verificationUrl: 'https://www.credly.com/badges/same-badge/',
    }),
    badge('second', {
      verificationUrl: 'https://www.credly.com/badges/SAME-BADGE/public_url',
    }),
  ]
  assert.throws(
    () => stageManualAchievements(records.map((record) => manifest(record))),
    /Input 2, record 1\. Duplicate credential verification URL/,
  )
  const approved = records.map((record) => ({
    ...record,
    featured: false,
    publication: 'public',
    verificationStatus: 'issuer-link',
  }))
  assert.throws(
    () => projectPublicAchievements([manifest(...approved)]),
    /Duplicate credential verification URL/,
  )
})

test('manual staging validates URLs and requires a credential link for issuer verification', () => {
  const referenceUrl = 'https://app.pluralsight.com/profile/Example'
  assert.throws(
    () =>
      stageManualAchievements([
        manifest(
          badge('sample', {
            referenceUrl,
            verificationStatus: 'issuer-verified',
          }),
        ),
      ]),
    /Invalid verificationUrl/,
  )

  for (const referenceUrl of [
    'https://app.pluralsight.com/achievements',
    'https://app.pluralsight.com/profile/Example?session=private',
    'https://www.credly.com/users/example/badges.json',
  ]) {
    assert.throws(
      () =>
        stageManualAchievements([manifest(badge('sample', { referenceUrl }))]),
      /Invalid referenceUrl/,
    )
  }
})

test('only individual Pluralsight share pages qualify as verification links', () => {
  const base = 'https://app.pluralsight.com'
  const share = `${base}/achievements/share/aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee`
  const entry = badge('pluralsight-badge', {
    issuer: 'Pluralsight',
    source: 'pluralsight',
    platform: undefined,
    verificationStatus: 'issuer-link',
    verificationUrl: share,
  })

  const staged = stageManualAchievements([manifest(entry)])
  assert.equal(staged.records[0].verificationUrl, share)
  assert.equal(staged.records[0].publication, 'review-required')

  for (const verificationUrl of [
    `${base}/achievements`,
    `${base}/profile/Example`,
    `${base}/achievements/share/private`,
    `${share}?session=private`,
  ]) {
    assert.throws(
      () => stageManualAchievements([manifest({ ...entry, verificationUrl })]),
      /Invalid verificationUrl/,
    )
  }

  assert.throws(
    () =>
      stageManualAchievements([
        manifest(entry, {
          ...entry,
          id: 'duplicate-badge',
          verificationUrl: share.replace('aaaaaaaa', 'AAAAAAAA') + '/',
        }),
      ]),
    /Duplicate credential verification URL/,
  )
})

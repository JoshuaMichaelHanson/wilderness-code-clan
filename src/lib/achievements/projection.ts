const achievementTypes = [
  'degree',
  'academic-course',
  'badge',
  'course-certificate',
  'certification',
  'teaching',
] as const

const achievementSources = [
  'academic',
  'linkedin',
  'coursera',
  'credly',
  'pluralsight',
  'google-cloud',
  'manual',
] as const

const verificationStatuses = [
  'self-reported',
  'issuer-link',
  'issuer-verified',
] as const

export interface PublicAchievement {
  id: string
  title: string
  issuer: string
  source: (typeof achievementSources)[number]
  type: (typeof achievementTypes)[number]
  skills: string[]
  featured: boolean
  publication: 'public'
  verificationStatus: (typeof verificationStatuses)[number]
  sourceRef: string
  platform?: string
  courseCode?: string
  sourceTitle?: string
  description?: string
  issuedAt?: string
  expiresAt?: string
  referenceUrl?: string
  verificationUrl?: string
  imageUrl?: string
  relatedIds?: string[]
}

interface PublicSnapshot {
  schemaVersion: 1
  records: PublicAchievement[]
}

const approvedPaths = {
  referenceUrl: {
    'www.bu.edu': /^\/csmet\/profile\/[a-z0-9-]+\/?$/i,
    'www.linkedin.com': /^\/in\/[a-z0-9-]+\/?$/i,
    'www.credly.com': /^\/users\/[a-z0-9.-]+\/?$/i,
    'app.pluralsight.com': /^\/profile\/[a-z0-9_-]+\/?$/i,
  },
  verificationUrl: {
    'www.credly.com': /^\/badges\/[a-z0-9-]+(?:\/public_url)?\/?$/i,
    'www.coursera.org':
      /^\/account\/accomplishments\/(?:verify|specialization|professional-cert)\/[a-z0-9]+\/?$/i,
  },
  imageUrl: {
    'images.credly.com': /^\/[a-z0-9/_\-.]+\.(?:png|webp|jpe?g)$/i,
  },
} satisfies Record<string, Record<string, RegExp>>

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

function invalid(field: string): never {
  throw new Error(`Invalid ${field}`)
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readText(value: unknown, field: string) {
  if (
    typeof value !== 'string' ||
    value.trim().length === 0 ||
    value.length > 1200 ||
    /[<>\p{Cc}]/u.test(value)
  ) {
    invalid(field)
  }
  return value
}

function readChoice<T extends string>(
  value: unknown,
  options: readonly T[],
  field: string,
) {
  const match = options.find((option) => option === value)
  if (match === undefined) invalid(field)
  return match
}

function readSlug(value: unknown, field: string) {
  if (
    typeof value !== 'string' ||
    value.length > 128 ||
    !slugPattern.test(value)
  ) {
    invalid(field)
  }
  return value
}

function readSlugs(value: unknown, field: string) {
  if (!Array.isArray(value)) invalid(field)
  return [...new Set(value.map((item) => readSlug(item, field)))].sort()
}

function readDate(value: unknown, field: string) {
  if (value === undefined) return
  if (typeof value !== 'string') invalid(field)
  const parts = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(value)
  if (!parts) invalid(field)

  const [, year, month = '01', day = '01'] = parts
  const fullDate = `${year}-${month}-${day}`
  const date = new Date(`${fullDate}T00:00:00Z`)
  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== fullDate
  ) {
    invalid(field)
  }
  return value
}

function readPublicUrl(value: unknown, field: keyof typeof approvedPaths) {
  if (value === undefined) return
  if (
    typeof value !== 'string' ||
    !URL.canParse(value) ||
    /[\s\\]/u.test(value)
  ) {
    invalid(field)
  }

  const url = new URL(value)
  const hosts: Record<string, RegExp> = approvedPaths[field]
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.port ||
    !Object.hasOwn(hosts, url.hostname) ||
    !hosts[url.hostname].test(url.pathname) ||
    /[?#]/.test(value)
  ) {
    invalid(field)
  }
  return url.href
}

function parseRecord(input: unknown): {
  id: string
  publicRecord?: PublicAchievement
} {
  if (!isObject(input)) invalid('record')

  const publication = readChoice(
    input.publication,
    ['public', 'review-required'] as const,
    'publication',
  )
  const id = readSlug(input.id, 'id')
  const title = readText(input.title, 'title')
  const issuer = readText(input.issuer, 'issuer')
  const source = readChoice(input.source, achievementSources, 'source')
  const type = readChoice(input.type, achievementTypes, 'type')
  const skills = readSlugs(input.skills, 'skills')
  const featured = input.featured
  if (typeof featured !== 'boolean') invalid('featured')
  const verificationStatus = readChoice(
    input.verificationStatus,
    verificationStatuses,
    'verificationStatus',
  )
  const sourceRef = readText(input.sourceRef, 'sourceRef')
  const issuedAt = readDate(input.issuedAt, 'issuedAt')
  const expiresAt = readDate(input.expiresAt, 'expiresAt')
  const relatedIds =
    input.relatedIds === undefined
      ? undefined
      : readSlugs(input.relatedIds, 'relatedIds')

  if (publication === 'review-required') return { id }

  const publicRecord: PublicAchievement = {
    id,
    title,
    issuer,
    source,
    type,
    skills,
    featured,
    publication,
    verificationStatus,
    sourceRef,
    issuedAt,
    expiresAt,
    relatedIds,
    referenceUrl: readPublicUrl(input.referenceUrl, 'referenceUrl'),
    verificationUrl: readPublicUrl(input.verificationUrl, 'verificationUrl'),
    imageUrl: readPublicUrl(input.imageUrl, 'imageUrl'),
  }

  for (const field of [
    'platform',
    'courseCode',
    'sourceTitle',
    'description',
  ] as const) {
    if (input[field] !== undefined)
      publicRecord[field] = readText(input[field], field)
  }

  if (verificationStatus !== 'self-reported' && !publicRecord.verificationUrl) {
    invalid('verificationUrl for issuer verification')
  }
  return { id, publicRecord }
}

export function projectPublicAchievements(inputs: unknown[]): PublicSnapshot {
  const seen = new Set<string>()
  const publicRecords = new Map<string, PublicAchievement>()

  inputs.forEach((input, inputIndex) => {
    if (
      !isObject(input) ||
      input.schemaVersion !== 1 ||
      !Array.isArray(input.records)
    ) {
      throw new Error(
        `Input ${inputIndex + 1} must contain schemaVersion 1 and a records array`,
      )
    }

    input.records.forEach((record: unknown, recordIndex: number) => {
      try {
        const { id, publicRecord } = parseRecord(record)
        if (seen.has(id)) throw new Error('Duplicate id')
        seen.add(id)
        if (publicRecord) publicRecords.set(id, publicRecord)
      } catch (error) {
        const reason = error instanceof Error ? error.message : 'Invalid record'
        throw new Error(
          `Input ${inputIndex + 1}, record ${recordIndex + 1}. ${reason}`,
        )
      }
    })
  })

  const records = [...publicRecords.values()].sort((left, right) =>
    left.id < right.id ? -1 : 1,
  )
  for (const record of records) {
    const relatedIds = record.relatedIds?.filter(
      (relatedId) => relatedId !== record.id && publicRecords.has(relatedId),
    )
    record.relatedIds = relatedIds?.length ? relatedIds : undefined
  }

  return { schemaVersion: 1, records }
}

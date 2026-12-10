import type { PublicAchievement } from './projection'

export const achievementTypes = {
  degree: ['Degree', 'Degrees'],
  'academic-course': ['University course', 'University courses'],
  badge: ['Badge', 'Badges'],
  'course-certificate': ['Course certificate', 'Course certificates'],
  certification: ['Professional certification', 'Professional certifications'],
  teaching: ['Teaching', 'Teaching entries'],
} satisfies Record<PublicAchievement['type'], [string, string]>

export const achievementSources = {
  academic: 'Academic records',
  linkedin: 'LinkedIn',
  coursera: 'Coursera',
  credly: 'Credly',
  pluralsight: 'Pluralsight',
  'google-cloud': 'Google Cloud',
  manual: 'Owner-curated',
} satisfies Record<PublicAchievement['source'], string>

export const verificationLabels = {
  'self-reported': 'Self-reported',
  'issuer-link': 'Issuer link',
  'issuer-verified': 'Issuer verified',
} satisfies Record<PublicAchievement['verificationStatus'], string>

const topicNames: Record<string, string> = {
  ai: 'AI & agents',
  data: 'Data',
  cloud: 'Cloud',
  engineering: 'Engineering',
  web: 'Web development',
  'computer-science': 'Computer science',
  networking: 'Networking',
  leadership: 'Leadership',
  automation: 'Automation',
}

export const emptyFilters = {
  query: '',
  type: '',
  topic: '',
  issuer: '',
  source: '',
}
export type AchievementFilters = typeof emptyFilters

function topicKey(skill: string) {
  return skill === 'agents' ? 'ai' : skill
}

export function topicName(topic: string) {
  const key = topicKey(topic)
  if (Object.hasOwn(topicNames, key)) return topicNames[key]
  return key.charAt(0).toUpperCase() + key.slice(1).replaceAll('-', ' ')
}

export function getAchievementTypeCounts(records: PublicAchievement[]) {
  return (Object.keys(achievementTypes) as PublicAchievement['type'][])
    .map((id) => ({
      id,
      count: records.filter((record) => record.type === id).length,
    }))
    .filter(({ count }) => count > 0)
}

export function getAchievementTopics(records: PublicAchievement[]) {
  const counts = new Map<string, number>()
  for (const { skills } of records) {
    for (const topic of new Set(skills.map(topicKey))) {
      counts.set(topic, (counts.get(topic) ?? 0) + 1)
    }
  }

  const priority = [
    ...Object.keys(topicNames),
    ...[...counts.keys()]
      .filter((topic) => !Object.hasOwn(topicNames, topic))
      .sort(),
  ]
  return priority
    .filter((id) => counts.has(id))
    .map((id) => ({ id, label: topicName(id), count: counts.get(id) ?? 0 }))
}

export function filterAchievements(
  records: PublicAchievement[],
  filters: AchievementFilters,
) {
  const terms = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean)

  return records.filter((record) => {
    if (
      (filters.type && record.type !== filters.type) ||
      (filters.topic &&
        !record.skills.some((skill) => topicKey(skill) === filters.topic)) ||
      (filters.issuer && record.issuer !== filters.issuer) ||
      (filters.source && record.source !== filters.source)
    ) {
      return false
    }

    const searchable = [
      record.title,
      record.sourceTitle,
      record.issuer,
      record.platform,
      record.courseCode,
      record.description,
      achievementTypes[record.type][0],
      achievementSources[record.source],
      ...record.skills.flatMap((skill) => [skill, topicName(skill)]),
    ]
      .join(' ')
      .toLowerCase()

    return terms.every((term) => searchable.includes(term))
  })
}

export function formatAchievementDate(value: string) {
  if (value.length === 4) return value

  const date = new Date(
    value.length === 7 ? `${value}-01T00:00:00Z` : `${value}T00:00:00Z`,
  )
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: value.length === 10 ? 'numeric' : undefined,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

function compareDates(left: PublicAchievement, right: PublicAchievement) {
  const leftDate = left.issuedAt ?? ''
  const rightDate = right.issuedAt ?? ''
  return leftDate === rightDate ? 0 : leftDate < rightDate ? 1 : -1
}

function compareTitles(left: PublicAchievement, right: PublicAchievement) {
  return (
    left.title.localeCompare(right.title, 'en') ||
    left.id.localeCompare(right.id, 'en')
  )
}

export function orderAchievements(records: PublicAchievement[]) {
  return [...records].sort(
    (left, right) =>
      Number(right.featured) - Number(left.featured) ||
      compareDates(left, right) ||
      compareTitles(left, right),
  )
}

export function getAchievementSections(records: PublicAchievement[]) {
  const institutions = new Map<
    string,
    { degrees: PublicAchievement[]; courses: PublicAchievement[] }
  >()
  const years = new Map<string, PublicAchievement[]>()
  const undated: PublicAchievement[] = []
  const teaching: PublicAchievement[] = []

  for (const record of [...records].sort(
    (left, right) => compareDates(left, right) || compareTitles(left, right),
  )) {
    if (record.type === 'teaching') teaching.push(record)

    if (record.type === 'degree' || record.type === 'academic-course') {
      const institution = institutions.get(record.issuer) ?? {
        degrees: [],
        courses: [],
      }
      institution[record.type === 'degree' ? 'degrees' : 'courses'].push(record)
      institutions.set(record.issuer, institution)
    }

    if (record.issuedAt) {
      const year = record.issuedAt.slice(0, 4)
      const entries = years.get(year) ?? []
      entries.push(record)
      years.set(year, entries)
    } else {
      undated.push(record)
    }
  }

  return {
    institutions: [...institutions.entries()]
      .sort(([left], [right]) => left.localeCompare(right, 'en'))
      .map(([issuer, { degrees, courses }]) => ({
        issuer,
        degrees,
        courses: courses.sort(
          (left, right) =>
            (left.courseCode ?? '').localeCompare(
              right.courseCode ?? '',
              'en',
              { numeric: true },
            ) || compareTitles(left, right),
        ),
      })),
    years: [...years.entries()],
    undated,
    teaching,
  }
}

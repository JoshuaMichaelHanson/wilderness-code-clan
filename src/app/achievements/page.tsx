import type { Metadata } from 'next'

import { AchievementExplorer } from '@/components/achievements/AchievementExplorer'
import { ExpeditionHero } from '@/components/achievements/ExpeditionHero'
import {
  AcademicBasecamp,
  AchievementSources,
  LearningTrail,
  TrailGuide,
} from '@/components/achievements/ExpeditionSections'
import { Container } from '@/components/Container'
import snapshot from '@/lib/achievements/achievements.public.json'
import { getAchievementSections } from '@/lib/achievements/presentation'
import { projectPublicAchievements } from '@/lib/achievements/projection'

export const metadata: Metadata = {
  title: 'Achievements',
  description:
    'The Knowledge Expedition covers education, engineering, and the pursuit of what comes next. Explore university coursework, degrees, and learning milestones.',
}

export default function AchievementsPage() {
  const { records } = projectPublicAchievements([snapshot])
  const { institutions, teaching, years, undated } =
    getAchievementSections(records)

  return (
    <Container className="mt-12 sm:mt-20">
      <ExpeditionHero records={records} />
      <div className="mt-12 space-y-14 sm:mt-16 sm:space-y-18">
        <div>
          <AchievementExplorer records={records} />
        </div>
        <AcademicBasecamp institutions={institutions} />
        <TrailGuide teaching={teaching} />
        <LearningTrail years={years} undated={undated} />
        <AchievementSources records={records} />
      </div>
    </Container>
  )
}

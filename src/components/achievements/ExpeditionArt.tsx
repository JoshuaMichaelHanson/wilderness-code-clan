import type { PublicAchievement } from '@/lib/achievements/projection'

export function MountainIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2.5 19 9 6l4 8 2.5-4.5 6 9.5h-19Z" />
      <path d="m7 10 2 2 2-2" />
    </svg>
  )
}

export function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m5 8 5 5 5-5" />
    </svg>
  )
}

const categoryPaths = {
  degree:
    'm2.5 9 9.5-4.5L21.5 9l-9.5 4.5L2.5 9Zm4 2v5c3.5 3 7.5 3 11 0v-5m4-2v5',
  'academic-course':
    'M12 6v14m0-14C9 4 6 4 3 5v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z',
  badge:
    'M12 3l2.1 2.6 3.3-.1.8 3.2 2.6 2-1.3 3.1.5 3.2-3.1 1.2-1.9 2.7-3-.9-3 .9-1.9-2.7-3.1-1.2.5-3.2-1.3-3.1 2.6-2 .8-3.2 3.3.1L12 3Z',
  'course-certificate': 'M5 4h14v16H5zM8 8h8m-8 4h8m-8 4h4',
  certification: 'M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Zm-3 9 2 2 4-4',
  teaching: 'M4 4h16v11H4zM9 20l3-5 3 5m-8-9 3-3 3 2 3-3',
} satisfies Record<PublicAchievement['type'], string>

export function CategoryIcon({ type }: { type: PublicAchievement['type'] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d={categoryPaths[type]} />
    </svg>
  )
}

export function Topography({ className }: { className?: string }) {
  const contour =
    'M371 45c41-29 96-33 156-17 49 14 67 1 119-1 60-1 115 34 133 79 19 46-3 72-5 111-1 34 13 71-10 110-21 37-70 53-114 53-41 0-69 35-129 41-49 5-97-6-129-27-35-23-28-56-58-77-38-26-71-42-79-77-10-48 26-81 55-102 29-22 27-66 61-93Z'

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 800 440"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <g stroke="currentColor" opacity=".42">
        {[0.28, 0.42, 0.56, 0.71, 0.87, 1.02, 1.17, 1.32, 1.47].map((scale) => (
          <path
            key={scale}
            d={contour}
            vectorEffect="non-scaling-stroke"
            transform={`translate(550 215) scale(${scale}) translate(-550 -215)`}
          />
        ))}
      </g>
      <path
        d="M322 334c38-9 58-72 110-72 36 0 55 34 91 18 34-16 40-71 64-89 22-17 55-9 76-42"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeDasharray="2 7"
        opacity=".85"
      />
      <g fill="#a7f3d0" stroke="#183a2d" strokeWidth="3">
        <circle cx="322" cy="334" r="5" />
        <circle cx="524" cy="280" r="5" />
        <circle cx="663" cy="149" r="7" />
      </g>
      <circle cx="663" cy="149" r="14" stroke="currentColor" opacity=".65" />
    </svg>
  )
}

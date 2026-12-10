import { randomUUID } from 'node:crypto'
import { readFile, rename, rm, writeFile } from 'node:fs/promises'
import { parseArgs } from 'node:util'

import { projectPublicAchievements } from '../../src/lib/achievements/projection.ts'

const destination = new URL(
  '../../src/lib/achievements/achievements.public.json',
  import.meta.url,
)

async function exportSnapshot() {
  const { values } = parseArgs({
    options: {
      input: { type: 'string', multiple: true },
      write: { type: 'boolean' },
    },
  })
  if (!values.input?.length) {
    throw new Error(
      'Usage: npm run achievements:export -- --input PATH [--input PATH ...] [--write]',
    )
  }

  const inputs = await Promise.all(
    values.input.map(async (path, index) => {
      try {
        const text = await readFile(path, 'utf8')
        return JSON.parse(text.replace(/^\uFEFF/, ''))
      } catch {
        throw new Error(`Input ${index + 1} must be a readable JSON file`)
      }
    }),
  )
  const snapshot = projectPublicAchievements(inputs)
  const output = `${JSON.stringify(snapshot, null, 2)}\n`

  const current = await readFile(destination, 'utf8').catch((error) => {
    if (error.code === 'ENOENT') return ''
    throw new Error('Could not read the current public snapshot')
  })
  if (current.replace(/\r\n/g, '\n') === output) {
    console.log(
      `Public snapshot is current (${snapshot.records.length} records).`,
    )
    return
  }

  const previous = current
    ? projectPublicAchievements([JSON.parse(current)])
    : null
  const previousIds = new Set(previous?.records.map(({ id }) => id))
  const nextIds = new Set(snapshot.records.map(({ id }) => id))
  const additions = [...nextIds].filter((id) => !previousIds.has(id)).length
  const removals = [...previousIds].filter((id) => !nextIds.has(id)).length
  const summary = `${snapshot.records.length} public records (${additions} added, ${removals} removed)`

  if (!values.write) {
    console.log(`Preview only. Candidate snapshot has ${summary}.`)
    return
  }

  const temporary = new URL(`achievements.${randomUUID()}.tmp`, destination)
  try {
    await writeFile(temporary, output, { flag: 'wx' })
    await rename(temporary, destination)
  } finally {
    await rm(temporary, { force: true })
  }
  console.log(`Updated the public snapshot with ${summary}.`)
}

try {
  await exportSnapshot()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}

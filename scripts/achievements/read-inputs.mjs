import { readFile } from 'node:fs/promises'

export function readAchievementInputs(paths) {
  return Promise.all(
    paths.map(async (path, index) => {
      try {
        const text = await readFile(path, 'utf8')
        return JSON.parse(text.replace(/^\uFEFF/, ''))
      } catch {
        throw new Error(`Input ${index + 1} must be a readable JSON file`)
      }
    }),
  )
}

import { randomUUID } from 'node:crypto'
import { link, realpath, rm, writeFile } from 'node:fs/promises'
import {
  basename,
  dirname,
  isAbsolute,
  join,
  relative,
  resolve,
  sep,
} from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { stageManualAchievements } from '../../src/lib/achievements/projection.ts'
import { readAchievementInputs } from './read-inputs.mjs'

async function stage() {
  const { values } = parseArgs({
    options: {
      input: { type: 'string', multiple: true },
      output: { type: 'string' },
    },
  })
  if (!values.input?.length || !values.output) {
    throw new Error(
      'Usage: npm run achievements:stage -- --input PATH [--input PATH ...] --output NEW_PRIVATE_FILE',
    )
  }

  const checkout = await realpath(
    fileURLToPath(new URL('../../', import.meta.url)),
  )
  const requested = resolve(values.output)
  const parent = await realpath(dirname(requested)).catch(() => {
    throw new Error('Create the private output directory before staging')
  })
  const fromCheckout = relative(checkout, parent)
  if (
    !isAbsolute(fromCheckout) &&
    fromCheckout !== '..' &&
    !fromCheckout.startsWith(`..${sep}`)
  ) {
    throw new Error('Choose a private output location outside the checkout')
  }

  const snapshot = stageManualAchievements(
    await readAchievementInputs(values.input),
  )
  const destination = join(parent, basename(requested))
  const temporary = join(parent, `.achievements-${randomUUID()}.tmp`)
  try {
    await writeFile(temporary, `${JSON.stringify(snapshot, null, 2)}\n`, {
      flag: 'wx',
      mode: 0o600,
    })
    await link(temporary, destination)
  } catch (error) {
    if (error.code === 'EEXIST')
      throw new Error(
        'Staging output already exists. Choose a new file to preserve prior review decisions.',
      )
    throw new Error('Could not write the private staging file')
  } finally {
    await rm(temporary, { force: true })
  }
  const count = snapshot.records.length
  console.log(
    `Staged ${count} ${count === 1 ? 'record' : 'records'} for review.`,
  )
}

try {
  await stage()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}

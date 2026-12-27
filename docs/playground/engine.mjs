// Each line is visible for four seconds in the silent Greenhouse log.
const frames = [
  'Basil seedlings planted in tray A',
  'Mint moved into partial shade',
  'Soil moisture measured 32 percent',
  'Drip irrigation started at noon',
  'Vent opened to cool the greenhouse',
  'Basil harvested for the kitchen',
]

const alternatives = new Map(Object.entries({
  seedling: 'seedlings', plant: 'planted', planting: 'planted',
  move: 'moved', shaded: 'shade',
  dampness: 'moisture', reading: 'measured',
  water: 'irrigation', watering: 'irrigation', irrigate: 'irrigation',
  start: 'started', begin: 'started', began: 'started', midday: 'noon',
  ventilation: 'vent', open: 'opened', cooling: 'cool',
  harvest: 'harvested', picked: 'harvested', picking: 'harvested',
}))
const skip = new Set(['a', 'at', 'for', 'in', 'into', 'the', 'to'])

function words(text) {
  return text.toLowerCase().replaceAll('%', ' percent ').match(/[a-z]+|\d+(?:\.\d+)?/g) ?? []
}

export function searchClip(query = '') {
  const browse = !query.trim()
  const terms = new Set(words(query).filter(word => !skip.has(word)))
  const numbers = [...terms].filter(word => /^\d/.test(word))
  const results = []

  frames.forEach((text, index) => {
    const visible = new Set(words(text))
    if (numbers.some(number => !visible.has(number))) return

    // Count each word on the screen once. Exact words beat synonyms.
    const matches = []
    let score = 0
    for (const word of terms) {
      if (visible.delete(word)) {
        matches.push(word)
        score += 2
      } else {
        const synonym = alternatives.get(word)
        if (synonym && !terms.has(synonym) && visible.delete(synonym)) {
          matches.push(`${word} → ${synonym}`)
          score += 1
        }
      }
    }
    if (!browse && !score) return
    const second = index * 4
    const time = `00:${String(second).padStart(2, '0')}`
    results.push({ second, time, text, source: 'On screen', matches, score })
  })

  return results.sort((a, b) => b.score - a.score || a.second - b.second)
}

export function planSprint({ days = 3, verified = true, onBoard = false } = {}) {
  if (days !== 1 && days !== 3) throw new RangeError('Choose one or three days.')
  if (!verified) {
    return {
      state: 'evidence', title: 'Request a test report', days: 0,
      reason: 'F07 and F08 describe the same problem. Test Q01 is missing.',
      steps: ['Ask QA to reproduce the issue with VoiceOver.', 'Leave the board unchanged.'],
    }
  }
  if (onBoard) {
    return {
      state: 'existing', title: 'Keep the existing ticket', days: 0,
      reason: 'The board already has a ticket for the Continue button.',
      steps: ['Link F07, F08 and Q01 to that ticket.', 'Skip the duplicate.'],
    }
  }

  const reason = 'Q01 confirms that VoiceOver skips Continue. Finishing setup comes before dark mode.'
  if (days === 1) {
    return {
      state: 'investigate', title: 'Investigate the VoiceOver issue', days, reason,
      steps: ['Reproduce the problem and write a failing test.', 'Save the full fix for the next sprint.'],
    }
  }
  return {
    state: 'fix', title: 'Fix VoiceOver navigation', days, reason,
    steps: ['Spend two days fixing focus on Continue.', 'Spend one day testing setup in English and Arabic.'],
  }
}

// All five manual checks are complete in each example. No build ships automatically.
export function reviewRelease({ build = 42, report = true } = {}) {
  if (build !== 42 && build !== 43) throw new RangeError('Choose build 42 or 43.')
  const expected = 3
  if (!report) {
    return {
      state: 'evidence', title: 'Request the QA report', expected, notes: null,
      reason: `There is no retry result for build ${build}.`,
      next: 'Ask QA to repeat the test and attach the report for this build.',
    }
  }

  const notes = build === 42 ? ['A', 'B', 'C', 'C'] : ['A', 'B', 'C']
  if (notes.length !== expected || new Set(notes).size !== expected) {
    return {
      state: 'hold', title: 'Hold the release', expected, notes,
      reason: 'The phone lost the reply and tried again. The retry saved note C twice.',
      next: 'Check how retries identify each note. Test the fix on a new build.',
    }
  }
  return {
    state: 'review', title: 'Ready for human review', expected, notes,
    reason: 'The retry left exactly three notes. Each note appears once.',
    next: 'A reviewer still needs to decide whether to ship.',
  }
}

// Fictional sizes in decimal MB. Only leaves supply measurements.
const folders = new Map()
function folder(id, name, detail, contents, change = 0) {
  const children = Array.isArray(contents) ? contents : []
  const mb = children.length ? children.reduce((sum, row) => sum + row.mb, 0) : contents
  const delta = children.reduce((sum, row) => sum + row.delta, change)
  for (const child of children) {
    child.parent = id
    Object.freeze(child)
  }
  const row = { id, name, detail, mb, delta, parent: null, children: Object.freeze(children) }
  folders.set(id, row)
  return row
}

Object.freeze(folder('root', 'All measured files', 'Compare the same folders yesterday and today.', [
  folder('simulator', 'iOS Simulator', 'Most of the growth came from poster snapshots.', [
    folder('posters', 'Poster snapshots', 'The simulator saved new copies of system posters. These files account for 6.8 GB of growth.', 12600, 6800),
    folder('app', 'App data', 'The sample app still uses 20 MB. Its data did not grow.', 20),
    folder('wallpaper', 'Other wallpaper', 'Wallpaper files outside the poster snapshot count.', 500),
    folder('other', 'Other iPhone files', 'Includes 180 MB of logs and 1.1 GB of unclassified files.', 1280),
    folder('tablet', 'iPad simulator', 'An unavailable iPad still has 1.8 GB of shared containers and 600 MB of other files.', 2400),
  ]),
  folder('xcode', 'Xcode', 'Only DerivedData grew since yesterday.', [
    folder('derived', 'DerivedData', 'Xcode keeps build files and search indexes here.', 16800, 1200),
    folder('archives', 'Archives', 'Saved releases can contain files needed to read crash reports.', 7200),
  ]),
  folder('git', 'Git worktrees', 'Two working copies of Daybook share one Git history.', [
    folder('daybook', 'Main checkout', 'Daybook uses 4.5 GB including 900 MB of shared Git history. This row counts only the working files.', 3600, -300),
    folder('feature', 'Linked checkout', 'The second working copy can have changes that only exist here.', 2000),
    folder('shared', 'Shared Git history', 'Both working copies use these files. Count them once.', 900),
  ]),
]))

export function storage(id = 'root') {
  return folders.get(id)
}

export function formatSize(mb) {
  return mb < 1000 ? `${mb} MB` : `${mb / 1000} GB`
}

export function formatDelta(mb) {
  if (mb === 0) return 'No change'
  return (mb > 0 ? '+' : '−') + formatSize(Math.abs(mb))
}

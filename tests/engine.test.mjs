import assert from 'node:assert/strict'
import test from 'node:test'
import {
  searchClip, planSprint, reviewRelease, storage, formatSize, formatDelta,
} from '../docs/playground/engine.mjs'

test('an empty search browses the six on-screen captions in playback order', () => {
  const frames = searchClip('  ')
  assert.deepEqual(frames.map(frame => frame.second), [0, 4, 8, 12, 16, 20])
  for (const frame of frames) {
    assert.equal(frame.source, 'On screen')
    assert.equal(searchClip(frame.text)[0].second, frame.second)
  }
})

test('the watering example explains each synonym and quotes the original frame', () => {
  const results = searchClip('When did watering begin at midday?')
  assert.equal(results.length, 1)
  assert.equal(results[0].second, 12)
  assert.equal(results[0].time, '00:12')
  assert.equal(results[0].text, 'Drip irrigation started at noon')
  assert.deepEqual(searchClip('Watering began at midday')[0].matches, [
    'watering → irrigation', 'began → started', 'midday → noon',
  ])
})

test('multiple hits rank by evidence, breaking ties by playback order', () => {
  const seconds = query => searchClip(query).map(frame => frame.second)
  assert.deepEqual(seconds('BASIL'), [0, 20])
  assert.deepEqual(seconds('Basil harvest'), [20, 0])
  assert.deepEqual(seconds('basil mint shade'), [4, 0, 20])
  assert.deepEqual(seconds('watering mint'), [4, 12])
  assert.equal(searchClip('water watering irrigation irrigation')[0].score, 2)
})

test('every number in a query must match the original frame', () => {
  assert.equal(searchClip('Soil moisture 32%')[0].time, '00:08')
  for (const query of ['Soil moisture 38%', '32.5 percent', '32 or 31 percent']) {
    assert.deepEqual(searchClip(query), [])
  }
})

test('unrelated questions and filler words produce no hits', () => {
  for (const query of ['What is the battery voltage?', 'at the', '!?', 'cat']) {
    assert.deepEqual(searchClip(query), [])
  }
})

test('capacity changes the scope of the VoiceOver work', () => {
  const full = planSprint({ days: 3 })
  assert.equal(full.state, 'fix')
  assert.equal(full.days, 3)
  assert.match(full.steps.join(' '), /English and Arabic/)
  const short = planSprint({ days: 1 })
  assert.equal(short.state, 'investigate')
  assert.equal(short.days, 1)
  assert.match(short.steps.join(' '), /failing test/)
  assert.throws(() => planSprint({ days: 2 }), RangeError)
})

test('missing Q01 stops planning before the board check, and existing work is never duplicated', () => {
  for (const days of [1, 3]) {
    for (const onBoard of [false, true]) {
      const missing = planSprint({ days, verified: false, onBoard })
      assert.equal(missing.state, 'evidence')
      assert.equal(missing.days, 0)
    }
    const existing = planSprint({ days, verified: true, onBoard: true })
    assert.equal(existing.state, 'existing')
    assert.equal(existing.days, 0)
  }
})

test('the extra C holds build 42 and build 43 still needs a reviewer', () => {
  const failed = reviewRelease({ build: 42, report: true })
  assert.equal(failed.state, 'hold')
  assert.equal(failed.expected, 3)
  assert.deepEqual(failed.notes, ['A', 'B', 'C', 'C'])
  const passed = reviewRelease({ build: 43, report: true })
  assert.equal(passed.state, 'review')
  assert.deepEqual(passed.notes, ['A', 'B', 'C'])
  assert.throws(() => reviewRelease({ build: 44 }), RangeError)
})

test('removing the QA report never carries a result forward', () => {
  for (const build of [42, 43]) {
    const withReport = reviewRelease({ build, report: true })
    const missing = reviewRelease({ build, report: false })
    assert.equal(missing.state, 'evidence')
    assert.equal(missing.notes, null)
    assert.deepEqual(reviewRelease({ build, report: true }), withReport)
  }
})

test('storage totals reconcile in both scans and shared Git history appears once', () => {
  const seen = new Set()
  function check(row, parent) {
    assert.equal(row.parent, parent)
    assert.equal(storage(row.id), row)
    assert.equal(seen.has(row.id), false)
    seen.add(row.id)
    assert.ok(row.mb >= 0 && row.mb - row.delta >= 0)
    if (!row.children.length) return
    for (const child of row.children) check(child, row.id)
    for (const field of ['mb', 'delta']) {
      assert.equal(row[field], row.children.reduce((total, child) => total + child[field], 0))
    }
  }
  const root = storage()
  check(root, null)
  assert.ok(seen.has('shared'))
  assert.equal(storage('shared').parent, 'git')
  assert.equal(root.mb, 47300)
  assert.equal(root.mb - root.delta, 39600)
  assert.equal(storage('derived').delta, 1200)
  assert.equal(storage('daybook').delta, -300)
  assert.equal(storage('daybook').mb + storage('shared').mb, 4500)
  assert.equal(storage('feature').mb, 2000)
  assert.equal(storage('shared').mb, 900)
  assert.equal(storage('simulator').mb - storage('tablet').mb, 14400)
  assert.equal(storage('missing'), undefined)
  assert.throws(() => { root.children.pop() }, TypeError)
})

test('poster snapshots explain the growth while app data stays tiny', () => {
  const posters = storage('posters')
  const app = storage('app')
  assert.equal(posters.parent, 'simulator')
  assert.equal(app.parent, 'simulator')
  assert.equal(formatSize(posters.mb), '12.6 GB')
  assert.equal(formatDelta(posters.delta), '+6.8 GB')
  assert.equal(storage('simulator').delta, posters.delta)
  assert.equal(formatSize(app.mb), '20 MB')
  assert.equal(formatDelta(app.delta), 'No change')
  assert.equal(formatDelta(storage('git').delta), '−300 MB')
  assert.equal(formatDelta(storage().delta), '+7.7 GB')
})

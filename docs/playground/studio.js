import { searchClip, planSprint, reviewRelease, storage, formatSize, formatDelta } from './engine.mjs'

const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
function make(tag, text, className) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

const movie = $('#movie')
const query = $('#query')
const hits = $('#hits')
let targetSecond = 12
function seek(second) {
  movie.pause()
  targetSecond = second
  if (movie.readyState >= 1) movie.currentTime = second
}
movie.addEventListener('loadedmetadata', () => seek(targetSecond))
movie.addEventListener('error', () => { $('#media-error').hidden = false })
movie.querySelector('source').addEventListener('error', () => { $('#media-error').hidden = false })

function search() {
  const results = searchClip(query.value)
  hits.replaceChildren()
  if (!results.length) {
    movie.pause()
    hits.append(make('p', 'No matching caption. Try “Basil” or clear the search to browse all six scenes.', 'empty'))
    return
  }
  for (const { time, second, text, matches } of results) {
    const hit = make('button', undefined, 'hit')
    const quote = make('span', text)
    if (matches.length) quote.append(make('small', matches.join(' · ')))
    hit.append(make('span', time, 'time'), quote)
    hit.setAttribute('aria-pressed', String(hits.childElementCount === 0))
    hit.onclick = () => {
      seek(second)
      for (const el of hits.children) el.setAttribute('aria-pressed', String(el === hit))
    }
    hits.append(hit)
  }
  seek(results[0].second)
}
$('#search').onsubmit = event => { event.preventDefault(); search() }
query.addEventListener('input', () => { if (!query.value) search() })
for (const example of all('.examples button')) {
  example.onclick = () => { query.value = example.textContent; search() }
}

const radio = group => Number($('input[name="' + group + '"]:checked').value)
function showDecision(view, decision) {
  view.dataset.state = decision.state
  view.replaceChildren(make('h3', decision.title), make('p', decision.reason))
}

function plan() {
  const outcome = planSprint({ days:radio('days'), verified:$('#verified').checked, onBoard:$('#board').checked })
  showDecision($('#plan'), outcome)
  const steps = make('ol')
  for (const item of outcome.steps) steps.append(make('li', item))
  $('#plan').append(steps)
}

function review() {
  const decision = reviewRelease({ build:radio('build'), report:$('#report').checked })
  const view = $('#decision')
  showDecision(view, decision)
  if (decision.notes) {
    const notes = make('div', undefined, 'notes')
    for (const [i, note] of decision.notes.entries()) {
      notes.append(make('span', note, decision.notes.indexOf(note) === i ? '' : 'duplicate'))
    }
    view.append(notes, make('small', decision.notes.length + ' saved · ' + decision.expected + ' expected'))
  }
  view.append(make('p', decision.next))
}

function explore(id = 'root', focus = false) {
  const selected = storage(id)
  const group = selected.children.length ? selected : storage(selected.parent)
  const list = $('#breakdown')
  list.replaceChildren()
  if (group.parent) {
    const back = make('button', storage(group.parent).name, 'back')
    back.onclick = () => explore(group.parent, true)
    list.append(back)
  }
  for (const entry of group.children) {
    const row = make('button', undefined, 'row' + (entry.children.length ? ' chevron' : ''))
    row.append(make('span', entry.name), make('span', formatDelta(entry.delta), 'amount'))
    row.dataset.id = entry.id
    if (!entry.children.length) row.setAttribute('aria-pressed', String(entry.id === id))
    row.onclick = () => explore(entry.id, true)
    list.append(row)
  }
  const view = $('#measurement')
  view.replaceChildren(make('h3', selected.name), make('p', selected.detail))
  const previous = selected.mb - selected.delta
  for (const [label, value] of [['Yesterday',formatSize(previous)], ['Today',formatSize(selected.mb)], ['Change',formatDelta(selected.delta)]]) {
    const line = make('div', label, 'stat')
    line.append(make('strong', value, label === 'Change' ? 'amount' : ''))
    view.append(line)
  }
  const bar = make('div', undefined, 'bars')
  const fill = make('div')
  const fraction = selected.mb / storage().mb
  fill.style.width = (100 * fraction) + '%'
  bar.append(fill)
  view.append(bar, make('small', (fraction * 100).toFixed(fraction < 0.01 ? 2 : 1) + '% of all measured files today'))
  if (focus) (list.querySelector('[aria-pressed="true"]') || list.firstElementChild).focus({preventScroll:true})
}

const demos = {
  cliptrace: { repo:'ClipTrace', reset:search },
  sprinttriage: { repo:'SprintTriage', reset:plan },
  releasecheckagent: { repo:'ReleaseCheckAgent', reset:review },
  buildfootprint: { repo:'BuildFootprint', reset:explore },
}

// Load the walkthrough on demand so visitors can use the demos without downloading it.
const tour = $('#tour')
const watch = $('#watch')
const playTour = $('#play-tour')
function setPlayback(playing) {
  tour.querySelector('img').src = playing ? watch.href : 'walkthrough.png'
  playTour.textContent = playing ? 'Stop GIF' : 'Play GIF'
  playTour.setAttribute('aria-pressed', String(playing))
}
function showTour(playing) {
  movie.pause()
  setPlayback(playing)
  tour.showModal()
}
watch.onclick = event => {
  if (!tour.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  showTour(true)
}
playTour.onclick = () => setPlayback(playTour.getAttribute('aria-pressed') !== 'true')
tour.onclose = () => {
  tour.querySelector('img').removeAttribute('src')
  if (location.hash === '#walkthrough') history.replaceState(null, '', location.pathname + location.search)
  watch.focus({ preventScroll: true })
}
for (const section of all('[data-view]')) {
  const id = section.dataset.view
  if (id === 'sprinttriage' || id === 'releasecheckagent') section.onchange = demos[id].reset
  section.querySelector('.reset').onclick = () => {
    for (const input of section.querySelectorAll('input')) {
      if (input.type === 'search') input.value = input.defaultValue
      else input.checked = input.defaultChecked
    }
    for (const details of section.querySelectorAll('details')) details.open = false
    demos[id].reset()
  }
}
function openDemo() {
  const hash = location.hash.slice(1).toLowerCase()
  if (hash === 'walkthrough' && tour.showModal) showTour(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  else if (tour.open) tour.close()
  const id = Object.hasOwn(demos, hash) ? hash : 'cliptrace'
  if (id !== 'cliptrace') movie.pause()
  $('header a').href = '../#' + id
  for (const section of all('[data-view]')) section.hidden = section.dataset.view !== id
  for (const link of all('nav a')) {
    if (link.hash === '#' + id) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
  const {repo} = demos[id]
  $('#source').href = 'https://github.com/MahranBayed/' + repo
  document.title = repo + ' · AI playground · Mahran Bayed'
}
window.addEventListener('hashchange', openDemo)
openDemo()
search()
plan()
review()
explore()

const github = 'https://github.com/MahranBayed/'
const profile = github + 'MahranBayed/blob/main/README.md#'
function interactive(name, repo, seconds, caption, notes) {
  return {
    name, seconds, caption, action: ['Try the demo', '../playground/#' + repo.toLowerCase()],
    links: [['Swift code', github + repo], ['Project notes', profile + notes]]
  }
}
const projects = {
  cliptrace: interactive('ClipTrace', 'ClipTrace', 9,
    'A search for “Watering began at midday” finds “Drip irrigation started at noon” and jumps to the video at 00:12.', 'cliptrace'),
  sprinttriage: interactive('SprintTriage', 'SprintTriage', 14,
    'A VoiceOver bug blocks setup. See how a shorter sprint and a missing test report change the plan.', 'sprinttriage'),
  'release-check-agent': interactive('Release Check Agent', 'ReleaseCheckAgent', 10,
    'Build 42 saves a note twice after a retry. Build 43 saves three notes once each and goes to a human reviewer.', 'release-check-agent'),
  buildfootprint: interactive('BuildFootprint', 'BuildFootprint', 16,
    'Check RAM and disk space on a sample Mac, trace 6.8 GB of growth to simulator posters and review Xcode build files without deleting anything.', 'buildfootprint'),
  waraqlens: {
    name: 'WaraqLens', seconds: 10,
    caption: 'Check three leaves, rate each one and compare today’s results with earlier journal entries.',
    action: ['View on App Store', 'https://apps.apple.com/us/app/waraqlens-plant-care/id6780795394'],
    links: [['Project notes', profile + 'waraqlens--plant-care']]
  },
  nahllens: {
    name: 'NahlLens', seconds: 10,
    caption: 'Choose a hive, review possible Varroa mites on a frame and save the inspection for offline use.',
    action: ['View on App Store', 'https://apps.apple.com/us/app/nahllens-varroa-scanner/id6780807278'],
    links: [['Project notes', profile + 'nahllens--hive-inspections']]
  },
  trailqueue: {
    name: 'TrailQueue', seconds: 15,
    caption: 'The server saves an offline note but the reply gets lost. A retry clears the pending note and the server still has exactly three notes.',
    action: ['View Swift code', github + 'TrailQueue'],
    links: [['Try it in Xcode', github + 'TrailQueue#try-it']]
  },
  'release-check': {
    name: 'Release Check', seconds: 16,
    caption: 'Two items stay checked when the checklist switches to Arabic. Reopening Offline mode leaves only Fresh install checked back in English.',
    action: ['View both layouts', github + 'MahranBayed/blob/main/ReleaseCheck/README.md'],
    links: [['SwiftUI code', github + 'MahranBayed/blob/main/ReleaseCheck/Sources/ReleaseCheck/ReleaseCheckView.swift']]
  },
  orbit: {
    name: 'App gallery', seconds: 17, size: [810, 403],
    caption: 'App icons orbit an iPhone showing WaraqLens and NahlLens. Choose an icon in the interactive gallery to explore a project.',
    action: ['Open app gallery', '../'],
    links: [['AI playground', '../playground/']]
  },
  services: {
    name: 'iOS services', seconds: 19, size: [860, 244],
    caption: 'Five apps show how I build SwiftUI camera features, integrate on-device AI, localize apps for Arabic, test releases and develop offline games.',
    action: ['Book a call', 'https://calendly.com/mahran-bayed/30min'],
    links: [['App gallery', '../'], ['AI playground', '../playground/']]
  }
}

const $ = selector => document.querySelector(selector)
const menu = $('#projects')
const film = $('#film')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const requested = new URLSearchParams(location.search).get('project')
const key = Object.hasOwn(projects, requested) ? requested : 'orbit'
const project = projects[key]
let playing = false

function setPlayback(active) {
  playing = active
  $('#problem').hidden = true
  film.src = 'media/' + key + (active ? '.gif' : '.png')
  $('#symbol').setAttribute('d', active ? 'M8 8h8v8H8z' : 'M9 7l8 5-8 5z')
  $('#state').textContent = active ? 'Stop GIF' : 'Play GIF'
}

for (const [slug, item] of Object.entries(projects)) menu.add(new Option(item.name, slug))
menu.add(new Option('AI playground', 'playground'))
menu.value = key
menu.onchange = () => {
  location.href = menu.value === 'playground' ? '../playground/#walkthrough' : '?project=' + menu.value
}
window.addEventListener('pageshow', () => { menu.value = key })
document.title = project.name + ' · Walkthrough · Mahran Bayed'
$('h1').textContent = project.name
$('#duration').textContent = project.seconds + ' sec loop'
$('#caption').textContent = project.caption
film.alt = project.name + ' walkthrough. ' + project.caption
if (project.size) {
  film.width = project.size[0]
  film.height = project.size[1]
}
$('#action').textContent = project.action[0]
$('#action').href = project.action[1]
for (const [title, url] of project.links) {
  const link = document.createElement('a')
  link.href = url
  link.textContent = title
  $('nav').append(link)
}
$('#direct').href = 'media/' + key + '.gif'
film.onerror = () => { $('#problem').hidden = false }
$('#toggle').onclick = () => setPlayback(!playing)
motion.addEventListener('change', () => { if (motion.matches) setPlayback(false) })
$('section').hidden = false
$('footer').hidden = false
setPlayback(!motion.matches)

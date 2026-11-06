const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')
const esbuild = require('esbuild')

const root = path.resolve(__dirname, '../..')
function load(entry) {
  const result = esbuild.buildSync({ entryPoints: [path.join(root, entry)], bundle: true, platform: 'node', format: 'cjs', write: false, logLevel: 'silent' })
  const loaded = { exports: {} }
  new Function('module', 'exports', 'require', result.outputFiles[0].text)(loaded, loaded.exports, require)
  return loaded.exports
}
const { ADVENTURE_THEMES, adventureSteps } = load('src/data/adventures.ts')
const { adventureReviews, adventureSummary } = load('src/utils/adventure.ts')
const { packIsCorrect, sortIsCorrect, sequenceIsCorrect, outfitIsCorrect, gameObservation } = load('src/utils/adventureGames.ts')
const themes = ADVENTURE_THEMES
const lessons = themes.flatMap(theme => theme.lessons)
const record = (day, mode = 'lesson', lessonId = 'picnic-1') => ({ themeId: 'picnic', lessonId, mode, completedAt: `${day}T12:00:00+08:00`, responses: [] })

test('sixty-one stories retain all original places and complete the seven proposed themes', () => {
  assert.equal(themes.length, 17)
  assert.deepEqual(Object.fromEntries(themes.map(theme => [theme.id, theme.lessons.length])), { picnic: 3, colors: 3, weather: 3, feelings: 4, family: 3, kitchen: 4, toys: 4, pets: 4, move: 4, clothes: 3, positions: 4, park: 3, transport: 3, birthday: 3, shapes: 4, routines: 4, friends: 5 })
  assert.deepEqual(themes.map(theme => theme.difficulty), [...Array(5).fill(1), ...Array(10).fill(2), ...Array(2).fill(3)])
  assert.equal(lessons.length, 61)
  assert.equal(new Set(lessons.map(lesson => lesson.id)).size, 61)
  for (const [id, count] of [['picnic', 3], ['colors', 3], ['weather', 3], ['kitchen', 4], ['toys', 4], ['pets', 4], ['move', 4], ['clothes', 3], ['routines', 4], ['friends', 5]]) {
    assert.deepEqual(themes.find(theme => theme.id === id).lessons.map(lesson => lesson.id), Array.from({ length: count }, (_, i) => `${id}-${i + 1}`))
  }
  const sizes = ['picnic', 'move', 'friends'].map(id => themes.find(theme => theme.id === id).lessons.reduce((total, lesson) => total + lesson.steps.length, 0))
  assert.ok(sizes[0] < sizes[1] && sizes[1] < sizes[2])
  for (const lesson of lessons) {
    assert.equal(new Set(lesson.steps.map(step => step.id)).size, lesson.steps.length)
    for (const kind of ['story', 'discover', 'listen', 'speak', 'transfer']) assert.ok(lesson.steps.some(step => step.kind === kind), `${lesson.id} lacks ${kind}`)
    assert.ok(lesson.steps.some(step => step.kind === 'choose' || (step.kind === 'sequence' && step.mode === 'create') || (['paint', 'dress', 'locate', 'build'].includes(step.kind) && !step.target) || (step.kind === 'serve' && !step.requests)), `${lesson.id} lacks a free choice`)
    assert.equal(lesson.steps.at(-1).kind, 'transfer')
    assert.ok(lesson.steps.length <= 10)
    assert.ok([1, 2, 3].includes(lesson.difficulty))
    for (const step of lesson.steps) {
      if (step.kind === 'listen') assert.equal(step.options.filter(word => word.id === step.target).length, 1)
      if (step.kind === 'choose') assert.ok(step.options.every(option => !Object.hasOwn(option, 'correct')))
      if (step.choiceFrom) assert.ok(lesson.steps.slice(0, lesson.steps.indexOf(step)).some(item => (item.kind === 'choose' || (['paint', 'locate'].includes(item.kind) && !item.target)) && item.id === step.choiceFrom))
      if (step.sequenceFrom) assert.ok(lesson.steps.some(item => item.kind === 'sequence' && item.mode === 'create' && item.id === step.sequenceFrom))
      if (step.outfitFrom) assert.ok(lesson.steps.slice(0, lesson.steps.indexOf(step)).some(item => item.kind === 'dress' && !item.target && item.id === step.outfitFrom))
      if (step.mealFrom) assert.ok(lesson.steps.slice(0, lesson.steps.indexOf(step)).some(item => item.kind === 'serve' && !item.requests && item.id === step.mealFrom))
      if (step.buildFrom) assert.ok(lesson.steps.slice(0, lesson.steps.indexOf(step)).some(item => item.kind === 'build' && !item.target && item.id === step.buildFrom))
      if (step.kind === 'discover') assert.ok(step.words.length <= 4)
      if (step.kind === 'pack' || step.kind === 'serve') {
        assert.equal(new Set(step.options.map(word => word.id)).size, step.options.length)
        if (step.requests) {
          assert.ok(step.requests.length > 0)
          assert.equal(new Set(step.requests.map(item => item.word.id)).size, step.requests.length)
          assert.ok(step.requests.every(item => item.count > 0 && Number.isInteger(item.count) && step.options.some(word => word.id === item.word.id)))
        }
        assert.ok((step.initial ?? []).every(id => step.options.some(word => word.id === id)))
        if (step.kind === 'serve') {
          assert.ok(step.options.length >= 2 && step.options.length <= 4)
          assert.ok(step.options.every(word => step.replies[word.id]?.audioUrl && step.replies[word.id]?.text.en))
        }
      }
      if (step.kind === 'sort') {
        assert.equal(new Set(step.items.map(item => item.id)).size, step.items.length)
        assert.ok(step.items.every(item => step.groups.some(group => group.id === item.group)))
      }
      if (step.kind === 'sequence') {
        assert.ok(step.order.length >= 2 && step.order.length <= 4)
        assert.ok(step.order.every(id => step.options.some(word => word.id === id)))
        if (step.mode === 'story') assert.equal(new Set(step.order).size, step.order.length)
      }
      if (step.kind === 'paint') {
        assert.ok(step.colors.length >= 2 && step.colors.length <= 4)
        assert.equal(new Set(step.colors.map(color => color.word.id)).size, step.colors.length)
        if (step.target) assert.ok(step.colors.some(color => color.word.id === step.target))
        assert.ok(step.colors.every(color => color.reply.text.en === `It's ${color.word.id}.`))
      }
      if (step.kind === 'search') {
        const ids = step.spots.map(spot => spot.word.id)
        assert.equal(new Set(ids).size, ids.length)
        assert.ok(ids.length >= 2 && ids.length <= 4)
        assert.equal(new Set(step.targets).size, step.targets.length)
        assert.ok(step.targets.length >= 1 && step.targets.length <= 2)
        assert.ok(step.targets.every(id => ids.includes(id)))
        assert.ok(step.spots.every(spot => [spot.x, spot.y, spot.width, spot.height].every(Number.isFinite) && spot.x >= 0 && spot.y >= 0 && spot.width > 0 && spot.height > 0 && spot.x + spot.width <= 100 && spot.y + spot.height <= 100))
      }
      if (step.kind === 'missing') {
        assert.ok(step.options.length >= 2 && step.options.length <= 4)
        assert.equal(new Set(step.options.map(word => word.id)).size, step.options.length)
        assert.equal(step.options.filter(word => word.id === step.missing).length, 1)
      }
      if (step.kind === 'dress') {
        const ids = step.options.map(word => word.id)
        assert.ok(ids.length >= 2 && ids.length <= 4)
        assert.equal(new Set(ids).size, ids.length)
        assert.ok((step.initial ?? []).every(id => ids.includes(id)))
        assert.equal(new Set(step.initial ?? []).size, (step.initial ?? []).length)
        if (step.target) {
          assert.ok(step.target.length >= 1 && step.target.length <= 3)
          assert.equal(new Set(step.target).size, step.target.length)
          assert.ok(step.target.every(id => ids.includes(id)))
        }
      }
      if (step.kind === 'locate') {
        const ids = step.options.map(word => word.id)
        assert.ok(ids.length >= 2 && ids.length <= 4)
        assert.equal(new Set(ids).size, ids.length)
        assert.ok(ids.every(id => ['in', 'on', 'under', 'behind'].includes(id) && step.replies[id]))
        if (step.target) assert.ok(ids.includes(step.target))
      }
      if (step.kind === 'build') {
        assert.ok(step.options.length >= 2 && step.options.length <= 4)
        assert.equal(new Set(step.options.map(word => word.id)).size, step.options.length)
        assert.equal(new Set(step.slots.map(slot => slot.id)).size, step.slots.length)
        assert.ok(step.slots.length >= 2 && step.slots.length <= 4)
        assert.ok(step.slots.every(slot => [slot.x, slot.y, slot.width, slot.height].every(Number.isFinite) && slot.x >= 0 && slot.y >= 0 && slot.width > 0 && slot.height > 0 && slot.x + slot.width <= 100 && slot.y + slot.height <= 100))
        assert.ok(step.options.every(word => step.replies[word.id]?.audioUrl && step.replies[word.id]?.text.en))
        if (step.target) {
          assert.deepEqual(Object.keys(step.target).sort(), step.slots.map(slot => slot.id).sort())
          assert.ok(Object.values(step.target).every(id => step.options.some(word => word.id === id)))
        }
      }
    }
  }
})

test('every course image and English audio exists, and new audio matches the transcript', () => {
  const refs = new Set()
  function visit(value) {
    if (typeof value === 'string' && /^\/(images|audio)\//.test(value)) refs.add(value)
    else if (value && typeof value === 'object') Object.values(value).forEach(visit)
  }
  visit(themes)
  for (const ref of refs) {
    const file = path.join(root, 'public', ref)
    assert.ok(fs.existsSync(file), `Missing ${ref}`)
    assert.ok(fs.statSync(file).size > 0, `Empty ${ref}`)
  }
  const base = JSON.parse(fs.readFileSync(path.join(root, 'src/data/adventureSpeech.json')))
  const expansion = JSON.parse(fs.readFileSync(path.join(root, 'src/data/adventureExpansionSpeech.json')))
  assert.ok(Object.keys(expansion).every(key => !Object.hasOwn(base, key)))
  const source = { ...base, ...expansion }
  const generated = JSON.parse(fs.readFileSync(path.join(root, 'public/audio/adventure/transcripts.json')))
  for (const [id, line] of Object.entries(source)) assert.equal(generated[id], line.en, `Stale speech: ${id}`)
})

test('a completed story never turns unobserved speech or postponed real-life play into achievement', () => {
  const responses = [
    { stepId: 'listen', kind: 'listen', skill: 'listening', observation: 'supported', mistakes: 1 },
    { stepId: 'choose', kind: 'choose', observation: 'participated', selected: 'banana' },
    { stepId: 'speak', kind: 'speak', skill: 'speaking', observation: 'unobserved' },
    { stepId: 'real-life', kind: 'transfer', skill: 'transfer', observation: 'later' },
  ]
  const summary = adventureSummary(responses)
  assert.equal(summary.find(item => item.skill === 'listening').independent, 0)
  assert.equal(summary.find(item => item.skill === 'speaking').unobserved, 1)
  assert.equal(summary.find(item => item.skill === 'speaking').independent, 0)
  assert.equal(summary.find(item => item.skill === 'transfer').later, 1)
  assert.equal(summary.find(item => item.skill === 'transfer').independent, 0)
})

test('spaced review uses distinct calendar days; same-day replays cannot accelerate intervals', () => {
  assert.equal(adventureReviews(themes, [record('2026-10-25')], '2026-10-25').length, 0)
  assert.equal(adventureReviews(themes, [record('2026-10-25')], '2026-10-26').length, 1)
  assert.equal(adventureReviews(themes, [record('2026-10-25'), record('2026-10-25', 'review')], '2026-10-26').length, 1)
  const secondDay = [record('2026-10-25'), record('2026-10-26', 'review')]
  assert.equal(adventureReviews(themes, secondDay, '2026-10-28').length, 0)
  assert.equal(adventureReviews(themes, secondDay, '2026-10-29').length, 1)
  const thirdDay = [...secondDay, record('2026-10-29', 'review')]
  assert.equal(adventureReviews(themes, thirdDay, '2026-11-04').length, 0)
  assert.equal(adventureReviews(themes, thirdDay, '2026-11-05').length, 1)
})

test('review omits introductions and keeps an expression opportunity and offline transfer', () => {
  for (const lesson of lessons) {
    const steps = adventureSteps(lesson, true)
    assert.ok(steps.every(step => !['story', 'discover', 'choose'].includes(step.kind) && !(['paint', 'dress', 'locate', 'build'].includes(step.kind) && !step.target) && !(step.kind === 'serve' && !step.requests)))
    assert.ok(steps.some(step => step.kind === 'speak'))
    assert.equal(steps.at(-1).kind, 'transfer')
    const games = steps.filter(step => ['pack', 'sort', 'sequence', 'paint', 'search', 'missing', 'dress', 'serve', 'locate', 'build'].includes(step.kind))
    assert.ok(games.length <= 1)
    assert.ok(games.every(step => !step.guided && step.mode !== 'create'))
  }
})

test('new themes recycle a few words, preserve genuine personal choices and retain actual creations for expression', () => {
  const expected = { feelings: [['happy', 'sad'], ['angry', 'tired']], positions: [['in', 'on'], ['under', 'behind']], family: [['mom', 'dad'], ['grandma', 'grandpa']], park: [['swing', 'slide'], ['run', 'stop']], transport: [['car', 'bus'], ['bike', 'train']], birthday: [['cake', 'gift'], ['candle', 'balloon']] }
  for (const [id, introductions] of Object.entries(expected)) {
    const theme = themes.find(item => item.id === id)
    assert.deepEqual(theme.lessons.slice(0, 2).map(lesson => lesson.steps.find(step => step.kind === 'discover').words.map(word => word.id)), introductions)
    for (const lesson of theme.lessons) {
      if (id === 'feelings') {
        const personal = lesson.steps.find(step => step.id === 'my-feeling')
        assert.equal(personal.kind, 'choose')
        assert.ok(personal.options.every(option => !Object.hasOwn(option, 'correct')))
        assert.equal(lesson.steps.find(step => step.id === 'tell-feeling').choiceFrom, personal.id)
      }
    }
  }
  const soundGame = lessons.find(lesson => lesson.id === 'transport-2').steps.find(step => step.id === 'ride-sound-rhyme')
  assert.equal(soundGame.skill, 'understanding')
  const ownGame = lessons.find(lesson => lesson.id === 'park-3')
  assert.equal(ownGame.steps.find(step => step.id === 'act-my-game').skill, 'understanding')
  assert.equal(ownGame.steps.find(step => step.id === 'tell-my-game').skill, 'speaking')
  for (const lesson of lessons) {
    for (const step of lesson.steps.filter(item => item.buildFrom)) {
      const source = lesson.steps.find(item => item.id === step.buildFrom)
      assert.equal(source.kind, 'build')
      assert.equal(source.target, undefined)
      assert.ok(!adventureSteps(lesson, true).some(item => item.id === source.id))
    }
  }
})

test('color-and-shape prompts cannot be answered by matching only one feature', () => {
  const task = lessons.find(lesson => lesson.id === 'shapes-3').steps.find(step => step.id === 'red-circle-request')
  assert.equal(task.target, 'red-circle')
  assert.deepEqual(new Set(task.options.map(word => word.id)), new Set(['red-circle', 'blue-circle', 'red-square']))
  const pattern = lessons.find(lesson => lesson.id === 'shapes-4').steps.find(step => step.id === 'shape-path')
  assert.equal(pattern.mode, 'actions')
  assert.deepEqual(pattern.order, ['circle', 'square', 'circle'])
})

test('everyday places introduce two words at a time and keep the child’s actual outfit for expression', () => {
  const expected = { weather: [['sunny', 'rainy'], ['windy', 'snowy']], clothes: [['hat', 'coat'], ['boots', 'umbrella']], routines: [['wash', 'eat'], ['brush', 'sleep']], kitchen: [['bread', 'milk'], ['egg', 'water']] }
  for (const [id, introductions] of Object.entries(expected)) {
    const theme = themes.find(theme => theme.id === id)
    assert.equal(theme.words.length, 4)
    assert.deepEqual(theme.lessons.slice(0, 2).map(lesson => lesson.steps.find(step => step.kind === 'discover').words.map(word => word.id)), introductions)
  }
  for (const lesson of themes.find(theme => theme.id === 'clothes').lessons) {
    const outfit = lesson.steps.find(step => step.id === 'my-outfit')
    assert.equal(outfit.kind, 'dress')
    assert.equal(outfit.target, undefined)
    assert.equal(lesson.steps.find(step => step.kind === 'speak').outfitFrom, outfit.id)
    assert.ok(!adventureSteps(lesson, true).some(step => step.id === outfit.id))
  }
})

test('kitchen orders preserve real serving quantities and expression follows a freely chosen tray', () => {
  const kitchen = themes.find(theme => theme.id === 'kitchen')
  assert.deepEqual(kitchen.words, ['bread', 'milk', 'egg', 'water'])
  assert.equal(kitchen.lessons.reduce((total, lesson) => total + lesson.steps.length, 0), 34)
  const first = kitchen.lessons[0].steps.find(step => step.kind === 'serve')
  assert.equal(first.guided, true)
  assert.deepEqual(first.options.map(word => word.id), ['bread', 'milk'])
  const repair = kitchen.lessons[2].steps.find(step => step.id === 'fix-puppys-order')
  assert.deepEqual(repair.requests.map(request => [request.word.id, request.count]), [['bread', 2], ['egg', 1]])
  assert.deepEqual(repair.initial, ['bread', 'milk'])
  assert.equal(repair.guest, 'puppy')
  for (const lesson of kitchen.lessons.slice(1)) {
    const own = lesson.steps.find(step => step.id === 'my-order')
    assert.equal(own.kind, 'serve')
    assert.equal(own.requests, undefined)
    assert.equal(lesson.steps.find(step => step.kind === 'speak').mealFrom, own.id)
    assert.ok(!adventureSteps(lesson, true).some(step => step.id === own.id))
  }
  const cafe = kitchen.lessons[3].steps.filter(step => step.kind === 'serve' && step.requests)
  assert.deepEqual(cafe.map(step => step.guest), ['puppy', 'cat'])
  assert.deepEqual(cafe.map(step => step.requests.map(request => request.word.id)), [['bread', 'water'], ['egg', 'milk']])
  const breakfastSort = kitchen.lessons[2].steps.find(step => step.kind === 'sort')
  assert.ok(breakfastSort.items.every(item => item.group === (['milk', 'water'].includes(item.word.id) ? 'drinks' : 'food')))
})

test('an outfit matches the whole request and rejects extra items, omissions and repeated boots', () => {
  assert.equal(outfitIsCorrect(['hat', 'coat'], ['coat', 'hat']), true)
  assert.equal(outfitIsCorrect(['hat', 'coat'], ['hat']), false)
  assert.equal(outfitIsCorrect(['hat', 'coat'], ['hat', 'coat', 'umbrella']), false)
  assert.equal(outfitIsCorrect(['boots', 'umbrella'], ['boots', 'boots']), false)
  assert.equal(outfitIsCorrect(['hat', 'coat'], ['hat', 'boots']), false)
})

test('new places limit vocabulary, distinguish books from toys, and keep animal sounds separate from English listening', () => {
  const colorLessons = themes.find(theme => theme.id === 'colors').lessons
  assert.deepEqual(colorLessons[0].steps.find(step => step.kind === 'discover').words.map(word => word.id), ['red', 'yellow'])
  assert.deepEqual(themes.find(theme => theme.id === 'colors').words, ['red', 'yellow', 'blue', 'green'])
  assert.deepEqual(themes.find(theme => theme.id === 'pets').words, ['dog', 'cat', 'bird', 'fish'])
  const toySort = lessons.find(lesson => lesson.id === 'toys-4').steps.find(step => step.kind === 'sort')
  assert.ok(toySort.items.every(item => item.group === (item.word.id === 'book' ? 'books' : 'toys')))
  const call = lessons.find(lesson => lesson.id === 'pets-3').steps.find(step => step.id === 'animal-voice')
  assert.equal(call.skill, 'understanding')
  const summary = adventureSummary([{ stepId: call.id, kind: 'listen', skill: call.skill, observation: 'independent' }, { stepId: 'art', kind: 'paint', observation: 'participated', selected: 'yellow' }])
  assert.equal(summary.find(item => item.skill === 'listening').independent, 0)
  assert.equal(summary.find(item => item.skill === 'speaking').independent, 0)
  assert.equal(summary.find(item => item.skill === 'understanding').independent, 1)
})

test('packing checks exact counts, extra items and repairs instead of accepting a partial match', () => {
  const requests = [{ word: { id: 'apple' }, count: 2 }, { word: { id: 'banana' }, count: 1 }]
  assert.equal(packIsCorrect(requests, ['apple', 'banana', 'apple']), true)
  assert.equal(packIsCorrect(requests, ['apple', 'banana']), false)
  assert.equal(packIsCorrect(requests, ['apple', 'apple', 'banana', 'orange']), false)
  assert.equal(packIsCorrect(requests, ['apple', 'banana', 'banana']), false)
})

test('sorting requires every distinct card to reach its intended home', () => {
  const items = [{ id: 'apple-1', group: 'fruit' }, { id: 'apple-2', group: 'fruit' }, { id: 'book', group: 'toys' }]
  assert.equal(sortIsCorrect(items, { 'apple-1': 'fruit', 'apple-2': 'fruit', book: 'toys' }), true)
  assert.equal(sortIsCorrect(items, { 'apple-1': 'fruit', book: 'toys' }), false)
  assert.equal(sortIsCorrect(items, { 'apple-1': 'fruit', 'apple-2': 'toys', book: 'toys' }), false)
  assert.equal(sortIsCorrect(items, { 'apple-1': 'fruit', 'apple-2': 'fruit', book: 'toys', extra: 'fruit' }), false)
})

test('ordered games distinguish permutations, omissions and repeated actions', () => {
  assert.equal(sequenceIsCorrect(['clap', 'head', 'clap'], ['clap', 'head', 'clap']), true)
  assert.equal(sequenceIsCorrect(['clap', 'head', 'jump'], ['head', 'clap', 'jump']), false)
  assert.equal(sequenceIsCorrect(['clap', 'head', 'clap'], ['clap', 'head']), false)
  assert.equal(sequenceIsCorrect(['clap', 'head'], ['clap', 'head', 'jump']), false)
  assert.equal(gameObservation(false, false, 0), 'independent')
  assert.equal(gameObservation(true, false, 0), 'supported')
  assert.equal(gameObservation(false, true, 0), 'supported')
  assert.equal(gameObservation(false, false, 1), 'supported')
})

test('new participation records preserve original progress, retain completion after history trimming, and reset with the profile', () => {
  const previousStorage = globalThis.localStorage
  const values = new Map()
  globalThis.localStorage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) }
  try {
    const { useUserStore } = load('src/stores/userStore.ts')
    const store = useUserStore.getState()
    store.initializeUser('Test child')
    store.updateProgress({ lessonId: 's1-numbers-1', completed: true, stars: 2, coins: 20, errors: 0 })
    const old = JSON.stringify(useUserStore.getState().profile.lessons)
    store.recordAdventure(record('2026-10-25'))
    for (let i = 0; i < 161; i++) store.recordAdventure(record('2026-10-26', 'review', 'move-1'))
    const profile = useUserStore.getState().profile
    assert.equal(JSON.stringify(profile.lessons), old)
    assert.equal(profile.totalStars, 2)
    assert.equal(profile.totalCoins, 20)
    assert.equal(profile.adventures.length, 160)
    assert.ok(profile.adventureCompleted.includes('picnic-1'))
    assert.ok(!profile.adventureCompleted.includes('move-1'))
    store.resetProgress()
    assert.deepEqual(useUserStore.getState().profile.adventures, [])
    assert.deepEqual(useUserStore.getState().profile.adventureCompleted, [])
  } finally {
    if (previousStorage === undefined) delete globalThis.localStorage
    else globalThis.localStorage = previousStorage
  }
})

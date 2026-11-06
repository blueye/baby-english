import { Feedback, LessonConfig, LessonOption, LessonStage } from '@/types'
import { BAND_ANIMALS, BAND_HOTSPOTS, BAND_INFO, BAND_STORY, BandAnimal, bandAudio, bandLine } from '@/components/story/animalBandThings'

const feedback: Feedback = {
    correct: { message: { en: 'You found our band friend!', zh: '找到乐队朋友啦！' }, audioUrl: '/audio/feedback/correct.mp3' },
    incorrect: { message: { en: 'Listen again and have another try.', zh: '再听听，慢慢试一试。' }, audioUrl: '/audio/feedback/try-again.mp3' },
}

const cards = (): LessonOption[] => BAND_ANIMALS.map(animal => ({ id: animal, value: animal, image: BAND_INFO[animal].image, audioUrl: bandAudio(`word-${animal}`), correct: true }))

const storyStage = (home = false): LessonStage => ({
    id: 'stage-1', type: 'story',
    prompt: home ? { en: 'Home Fun: read our band story again together', zh: '家庭趣味活动：一起再读一遍乐队故事' } : { en: 'The animal band', zh: '动物乐队来啦' },
    scenes: BAND_STORY, feedback,
})

function findStage(id: string, animal: BandAnimal, sentence: boolean): LessonStage {
    return {
        id, type: 'listen-tap', labels: 'hide',
        prompt: { en: 'Listen and find the animal', zh: '听一听，找找是哪位动物朋友' },
        promptAudio: bandAudio(`${sentence ? 'see' : 'find'}-${animal}`),
        options: BAND_ANIMALS.map(item => ({ id: item, value: item, image: BAND_INFO[item].image, correct: item === animal, audioUrl: bandAudio(`word-${item}`) })),
        feedback, hints: { after: 2, type: 'highlight' },
    }
}

function readStage(id: string, animal: BandAnimal, gray = false): LessonStage {
    const model = gray ? 'elephant-gray' : animal === 'elephant' ? 'elephant-lines' : 'see-octopus'
    return {
        id, type: 'photo-tap',
        prompt: { en: `${bandLine(model).en} Point, listen, and read together.`, zh: `${bandLine(model).zh} 指一指、听一听，再试一个词或一句话。` },
        promptImage: BAND_INFO[animal].image,
        options: [{ id: animal, value: gray ? 'gray' : animal, audioUrl: bandAudio(model), correct: true, hotspot: { x: 8, y: 8, w: 84, h: 84 } }],
        feedback,
    }
}

const plans: { title: LessonConfig['title']; description: LessonConfig['description']; stages: LessonStage[]; sticker?: boolean }[] = [
    { title: { en: 'Watch the story', zh: '看故事' }, description: { en: 'Meet Elephant and Octopus on our pretend music stage', zh: '大象和章鱼一起登上想象音乐舞台' }, stages: [storyStage()] },
    { title: { en: 'Meet the band', zh: '认一认' }, description: { en: 'Point and read elephant and octopus', zh: '点点图片，听读 elephant、octopus' }, stages: [{ id: 'stage-1', type: 'flash-cards', rowOf: 2, prompt: { en: 'Tap a friend and listen', zh: '点点动物朋友，听听它的名字' }, options: cards(), feedback }] },
    { title: { en: 'Listen and find', zh: '听一听' }, description: { en: 'Hear a word or a short sentence and find its picture', zh: '从听动物名字，到听 I can see… 找图片' }, stages: [findStage('stage-1', 'elephant', false), findStage('stage-2', 'octopus', false), findStage('stage-3', 'elephant', true), findStage('stage-4', 'octopus', true)] },
    { title: { en: 'Read together', zh: '一起读' }, description: { en: 'I can see an elephant. The elephant is gray.', zh: '指指大象，先听一听，再试一个词或一句话' }, stages: [readStage('stage-1', 'elephant'), readStage('stage-2', 'elephant', true), readStage('stage-3', 'octopus')] },
    { title: { en: 'Paint gray', zh: '涂一涂' }, description: { en: 'Listen: The elephant is gray.', zh: '听 The elephant is gray.，给大象找灰色' }, stages: [{ id: 'stage-1', type: 'paint', prompt: { en: 'The elephant is gray. Find gray!', zh: '大象是灰色的，找找灰色颜料！' }, promptAudio: bandAudio('paint-gray'), promptImage: '/images/animals/shadow-elephant.svg', revealImage: BAND_INFO.elephant.image, options: ['gray', 'red', 'blue'].map(color => ({ id: color, value: color, image: color === 'gray' ? '/images/animalband/pot-gray.svg' : `/images/colors/pot-${color}.svg`, correct: color === 'gray' })), finale: { text: bandLine('elephant-gray'), audioUrl: bandAudio('elephant-gray') }, feedback, hints: { after: 2, type: 'highlight' } }] },
    { title: { en: 'Matching pairs', zh: '翻一翻' }, description: { en: 'Four cards, two animal pairs; take your time', zh: '四张卡片、两对动物，慢慢翻，不计时' }, stages: [{ id: 'stage-1', type: 'memory-match', labels: 'hide', prompt: { en: 'Turn over two matching friends', zh: '翻出两张一样的动物朋友' }, options: cards(), feedback }] },
    { title: { en: 'Home Fun', zh: '亲子重读' }, description: { en: 'Read the story again with your child and practise the two new words', zh: '和孩子一起重读故事，练读两个新词，轮流指给对方看' }, sticker: true, stages: [storyStage(true), { id: 'stage-2', type: 'flash-cards', rowOf: 2, prompt: { en: 'Read elephant and octopus together. Point to a friend for your grown-up to read.', zh: '一起读 elephant、octopus。孩子指一个，家长读一个，再交换角色。' }, options: cards(), feedback }, { id: 'stage-3', type: 'photo-tap', prompt: { en: 'Tap, point and read together. You can clap a gentle beat or pretend to play.', zh: '点点动物，轮流指一指、读一读，也可以轻轻拍手，假装小演奏。' }, promptImage: '/images/animalband/band.svg', options: BAND_ANIMALS.map(animal => ({ id: animal, value: animal, audioUrl: bandAudio(`word-${animal}`), hotspot: BAND_HOTSPOTS[animal], correct: true })), finale: { text: bandLine('read-words'), audioUrl: bandAudio('read-words') }, feedback }] },
]

export const animalBandLessons: LessonConfig[] = plans.map((plan, index) => ({
    id: `s1-animalband-${index + 1}`, level: 'S1', theme: 'AnimalBand', title: plan.title, description: plan.description,
    targetWords: [...BAND_ANIMALS], order: index + 1, stages: plan.stages,
    reward: { stars: 3, coins: 30, ...(plan.sticker ? { stickers: ['sticker-animalband-octopus'] } : {}) },
}))

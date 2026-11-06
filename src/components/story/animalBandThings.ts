import speech from '@/data/animalBandSpeech.json'
import { StoryScene } from '@/types'

export const BAND_ANIMALS = ['elephant', 'octopus'] as const
export type BandAnimal = (typeof BAND_ANIMALS)[number]

export const BAND_INFO = {
    elephant: { zh: '大象', image: '/images/animals/elephant.svg' },
    octopus: { zh: '章鱼', image: '/images/animalband/octopus.svg' },
}

export const bandAudio = (key: keyof typeof speech) => `/audio/s1/animalband/${key}.mp3`
export const bandLine = (key: keyof typeof speech) => speech[key]

export const BAND_STORY: StoryScene[] = [
    { id: 'animalband-elephant', word: 'elephant', text: speech['see-elephant'], audioUrl: bandAudio('see-elephant'), image: BAND_INFO.elephant.image },
    { id: 'animalband-gray', word: 'gray', text: speech['elephant-gray'], audioUrl: bandAudio('elephant-gray'), image: '/images/animalband/pot-gray.svg' },
    { id: 'animalband-octopus', word: 'octopus', text: speech['see-octopus'], audioUrl: bandAudio('see-octopus'), image: BAND_INFO.octopus.image },
    { id: 'animalband-together', word: 'elephant and octopus', text: speech['play-together'], audioUrl: bandAudio('play-together'), image: '/images/animalband/band.svg' },
]

export const BAND_HOTSPOTS = {
    elephant: { x: 10, y: 27, w: 39, h: 62 },
    octopus: { x: 57, y: 28, w: 35, h: 62 },
}

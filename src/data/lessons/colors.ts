import { LessonConfig } from '@/types'

const s1ColorsLesson1: LessonConfig = {
  id: 's1-colors-1',
  level: 'S1',
  theme: 'Colors',
  title: '基本颜色',
  description: '学习红色、蓝色、黄色',
  targetWords: ['red', 'blue', 'yellow'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击红色 (Red)',
      promptAudio: '/audio/s1/colors/prompt-red.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'RED',
          text: 'Red',
          image: '/images/colors/red.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'BLUE',
          text: 'Blue',
          image: '/images/colors/blue.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'YELLOW',
          text: 'Yellow',
          image: '/images/colors/yellow.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: { message: '正确！这是红色！' },
        incorrect: { message: '再试试！' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-2',
      type: 'multiple-choice',
      prompt: '哪个是蓝色 (Blue)？',
      promptAudio: '/audio/s1/colors/prompt-blue.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'RED',
          text: 'Red - 红色',
          image: '/images/colors/red.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'BLUE',
          text: 'Blue - 蓝色',
          image: '/images/colors/blue.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'YELLOW',
          text: 'Yellow - 黄色',
          image: '/images/colors/yellow.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: { message: '太棒了！' },
        incorrect: { message: '想想看！' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击黄色 (Yellow)',
      promptAudio: '/audio/s1/colors/prompt-yellow.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'RED',
          text: 'Red',
          image: '/images/colors/red.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'BLUE',
          text: 'Blue',
          image: '/images/colors/blue.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'YELLOW',
          text: 'Yellow',
          image: '/images/colors/yellow.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: { message: '正确！这是黄色！' },
        incorrect: { message: '再试试！' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-4',
      type: 'voice-repeat',
      prompt: '跟我读：Yellow',
      promptAudio: '/audio/s1/colors/say-yellow.mp3',
      targetWords: ['yellow'],
      feedback: {
        correct: { message: '发音很棒!' },
        incorrect: { message: '继续加油!' },
      },
      required: false,
    },
  ],
  reward: {
    stars: 3,
    coins: 30,
    stickers: ['sticker-colors-1'],
  },
}

const s1ColorsLesson2: LessonConfig = {
  id: 's1-colors-2',
  level: 'S1',
  theme: 'Colors',
  title: '更多颜色',
  description: '学习绿色、橙色、紫色、棕色',
  targetWords: ['green', 'orange', 'purple', 'brown'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击绿色 (Green)',
      promptAudio: '/audio/s1/colors/prompt-green.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'GREEN',
          text: 'Green',
          image: '/images/colors/green.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'ORANGE',
          text: 'Orange',
          image: '/images/colors/orange.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'PURPLE',
          text: 'Purple',
          image: '/images/colors/purple.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: { message: '正确！这是绿色！' },
        incorrect: { message: '再试试！' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-2',
      type: 'multiple-choice',
      prompt: '找出橙色 (Orange)',
      promptAudio: '/audio/s1/colors/prompt-orange.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'GREEN',
          text: 'Green - 绿色',
          image: '/images/colors/green.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'ORANGE',
          text: 'Orange - 橙色',
          image: '/images/colors/orange.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'PURPLE',
          text: 'Purple - 紫色',
          image: '/images/colors/purple.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: { message: '很好！' },
        incorrect: { message: '再想想！' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击紫色 (Purple)',
      promptAudio: '/audio/s1/colors/prompt-purple.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'GREEN',
          text: 'Green',
          image: '/images/colors/green.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'PURPLE',
          text: 'Purple',
          image: '/images/colors/purple.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'BROWN',
          text: 'Brown',
          image: '/images/colors/brown.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: { message: '太棒了！这是紫色！' },
        incorrect: { message: '再试试！' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: '找出棕色 (Brown)',
      promptAudio: '/audio/s1/colors/prompt-brown.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'ORANGE',
          text: 'Orange - 橙色',
          image: '/images/colors/orange.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'BROWN',
          text: 'Brown - 棕色',
          image: '/images/colors/brown.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'BLACK',
          text: 'Black - 黑色',
          image: '/images/colors/black.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: { message: '正确！', audioUrl: '/audio/feedback/correct.mp3' },
        incorrect: { message: '想想看！', audioUrl: '/audio/feedback/try-again.mp3' },
      },
      hints: { after: 2, type: 'highlight' },
    },
  ],
  reward: {
    stars: 3,
    coins: 40,
    stickers: ['sticker-colors-2'],
  },
}

const s1ColorsLesson3: LessonConfig = {
  id: 's1-colors-3',
  level: 'S1',
  theme: 'Colors',
  title: '黑白颜色',
  description: '学习黑色和白色',
  targetWords: ['black', 'white'],
  order: 3,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击黑色 (Black)',
      promptAudio: '/audio/s1/colors/prompt-black.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'BLACK',
          text: 'Black',
          image: '/images/colors/black.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'WHITE',
          text: 'White',
          image: '/images/colors/white.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: { message: '正确！' },
        incorrect: { message: '再试试！' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-2',
      type: 'multiple-choice',
      prompt: '所有颜色中，哪个是白色？',
      promptAudio: '/audio/s1/colors/prompt-white.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'RED',
          text: 'Red - 红色',
          image: '/images/colors/red.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'BLACK',
          text: 'Black - 黑色',
          image: '/images/colors/black.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'WHITE',
          text: 'White - 白色',
          image: '/images/colors/white.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: { message: '完美！' },
        incorrect: { message: '再看看！' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-3',
      type: 'voice-repeat',
      prompt: '跟我读：Red',
      promptAudio: '/audio/s1/colors/say-red.mp3',
      targetWords: ['red'],
      feedback: {
        correct: { message: '读得真棒!' },
        incorrect: { message: '继续练习!' },
      },
      required: false,
    },
  ],
  reward: {
    stars: 3,
    coins: 40,
    stickers: ['sticker-colors-complete'],
  },
}

export const colorsLessons: LessonConfig[] = [
  s1ColorsLesson1,
  s1ColorsLesson2,
  s1ColorsLesson3,
]

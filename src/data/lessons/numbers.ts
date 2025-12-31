import { LessonConfig } from '@/types'

const s1NumbersLesson1: LessonConfig = {
  id: 's1-numbers-1',
  level: 'S1',
  theme: 'Numbers',
  title: '数字 1-3',
  description: '学习数字 1, 2, 3',
  targetWords: ['one', 'two', 'three'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击数字 1',
      promptAudio: '/audio/s1/numbers/prompt-one.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'ONE',
          text: '1',
          image: '/images/numbers/one.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'TWO',
          text: '2',
          image: '/images/numbers/two.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'THREE',
          text: '3',
          image: '/images/numbers/three.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '太棒了!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: '点击数字 2',
      promptAudio: '/audio/s1/numbers/prompt-two.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'ONE',
          text: '1',
          image: '/images/numbers/one.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'TWO',
          text: '2',
          image: '/images/numbers/two.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'THREE',
          text: '3',
          image: '/images/numbers/three.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '非常好!',
        },
        incorrect: {
          message: '再想想!',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击数字 3',
      promptAudio: '/audio/s1/numbers/prompt-three.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'ONE',
          text: '1',
          image: '/images/numbers/one.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'TWO',
          text: '2',
          image: '/images/numbers/two.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'THREE',
          text: '3',
          image: '/images/numbers/three.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '完美!',
        },
        incorrect: {
          message: '加油!',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
  ],
  reward: {
    stars: 3,
    coins: 30,
    stickers: ['sticker-number-1'],
  },
}

const s1NumbersLesson2: LessonConfig = {
  id: 's1-numbers-2',
  level: 'S1',
  theme: 'Numbers',
  title: '数字 4-6',
  description: '学习数字 4, 5, 6',
  targetWords: ['four', 'five', 'six'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'multiple-choice',
      prompt: '哪个是数字 4？',
      promptAudio: '/audio/s1/numbers/prompt-four.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'FOUR',
          text: '4 - Four',
          image: '/images/numbers/four.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'FIVE',
          text: '5 - Five',
          image: '/images/numbers/five.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'SIX',
          text: '6 - Six',
          image: '/images/numbers/six.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: { message: '正确!' },
        incorrect: { message: '再试一次!' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-2',
      type: 'multiple-choice',
      prompt: '哪个是数字 5？',
      promptAudio: '/audio/s1/numbers/prompt-five.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'FOUR',
          text: '4 - Four',
          image: '/images/numbers/four.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'FIVE',
          text: '5 - Five',
          image: '/images/numbers/five.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'SIX',
          text: '6 - Six',
          image: '/images/numbers/six.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: { message: '很好!' },
        incorrect: { message: '再想想!' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-3',
      type: 'voice-repeat',
      prompt: '跟我读：Six',
      promptAudio: '/audio/s1/numbers/say-six.mp3',
      targetWords: ['six'],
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
    stickers: ['sticker-number-2'],
  },
}

const s1NumbersLesson3: LessonConfig = {
  id: 's1-numbers-3',
  level: 'S1',
  theme: 'Numbers',
  title: '数字 7-10',
  description: '学习数字 7, 8, 9, 10',
  targetWords: ['seven', 'eight', 'nine', 'ten'],
  order: 3,
  stages: [
    {
      id: 'stage-1',
      type: 'drag-match',
      prompt: '把数字拖到对应的位置',
      promptAudio: '/audio/s1/numbers/prompt-drag-7-10.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'SEVEN',
          text: '7 - Seven',
          image: '/images/numbers/seven.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'EIGHT',
          text: '8 - Eight',
          image: '/images/numbers/eight.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'NINE',
          text: '9 - Nine',
          image: '/images/numbers/nine.svg',
          correct: true,
        },
        {
          id: 'opt-4',
          value: 'TEN',
          text: '10 - Ten',
          image: '/images/numbers/ten.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: { message: '匹配正确!' },
        incorrect: { message: '试试看!' },
      },
    },
    {
      id: 'stage-2',
      type: 'multiple-choice',
      prompt: '哪个是数字 10？',
      promptAudio: '/audio/s1/numbers/prompt-ten.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'EIGHT',
          text: '8 - Eight',
          image: '/images/numbers/eight.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'NINE',
          text: '9 - Nine',
          image: '/images/numbers/nine.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'TEN',
          text: '10 - Ten',
          image: '/images/numbers/ten.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: { message: '完美!' },
        incorrect: { message: '再试一次!' },
      },
      hints: { after: 2, type: 'highlight' },
    },
  ],
  reward: {
    stars: 3,
    coins: 40,
    stickers: ['sticker-number-3'],
  },
}

const s1NumbersLesson4: LessonConfig = {
  id: 's1-numbers-4',
  level: 'S1',
  theme: 'Numbers',
  title: '数字复习 1-10',
  description: '复习所有学过的数字',
  targetWords: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
  order: 4,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '找出数字 5',
      promptAudio: '/audio/s1/numbers/review-five.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'THREE',
          text: '3',
          image: '/images/numbers/three.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'FIVE',
          text: '5',
          image: '/images/numbers/five.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'SEVEN',
          text: '7',
          image: '/images/numbers/seven.svg',
          correct: false,
        },
        {
          id: 'opt-4',
          value: 'NINE',
          text: '9',
          image: '/images/numbers/nine.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: { message: '太棒了!' },
        incorrect: { message: '再试试!' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-2',
      type: 'multiple-choice',
      prompt: '哪个数字最大？',
      promptAudio: '/audio/s1/numbers/review-largest.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'SIX',
          text: '6 - Six',
          image: '/images/numbers/six.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'EIGHT',
          text: '8 - Eight',
          image: '/images/numbers/eight.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'TEN',
          text: '10 - Ten',
          image: '/images/numbers/ten.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: { message: '正确！10最大！' },
        incorrect: { message: '想想哪个最大？' },
      },
      hints: { after: 2, type: 'highlight' },
    },
    {
      id: 'stage-3',
      type: 'voice-repeat',
      prompt: '数一数：One, Two, Three',
      promptAudio: '/audio/s1/numbers/review-count.mp3',
      targetWords: ['one', 'two', 'three'],
      feedback: {
        correct: { message: '数得真棒!' },
        incorrect: { message: '继续练习!' },
      },
      required: false,
    },
  ],
  reward: {
    stars: 3,
    coins: 50,
    stickers: ['sticker-number-complete'],
  },
}

export const numbersLessons: LessonConfig[] = [
  s1NumbersLesson1,
  s1NumbersLesson2,
  s1NumbersLesson3,
  s1NumbersLesson4,
]

import { LessonConfig } from '@/types'

// Sample lesson data - S1 Numbers Lesson 1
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

// S1 Numbers Lesson 2: Numbers 4-6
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
      promptAudio: '/audio/s1/numbers/prompt-six.mp3',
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

// S1 Numbers Lesson 3: Numbers 7-10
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

// S1 Numbers Lesson 4: Review 1-10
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

// ===== S1 Colors Theme =====

// S1 Colors Lesson 1: Basic Colors (Red, Blue, Yellow)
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
      type: 'voice-repeat',
      prompt: '跟我读：Yellow',
      promptAudio: '/audio/s1/colors/prompt-yellow.mp3',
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

// S1 Colors Lesson 2: More Colors (Green, Orange, Purple)
const s1ColorsLesson2: LessonConfig = {
  id: 's1-colors-2',
  level: 'S1',
  theme: 'Colors',
  title: '更多颜色',
  description: '学习绿色、橙色、紫色',
  targetWords: ['green', 'orange', 'purple'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'drag-match',
      prompt: '把颜色单词拖到对应的图片',
      promptAudio: '/audio/s1/colors/prompt-drag-colors.mp3',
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
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'PURPLE',
          text: 'Purple',
          image: '/images/colors/purple.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: { message: '匹配正确！' },
        incorrect: { message: '试试看！' },
      },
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
  ],
  reward: {
    stars: 3,
    coins: 35,
    stickers: ['sticker-colors-2'],
  },
}

// S1 Colors Lesson 3: Black and White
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
      prompt: '跟我读颜色：Red, Blue, Green',
      promptAudio: '/audio/s1/colors/review-colors.mp3',
      targetWords: ['red', 'blue', 'green'],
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

// Lesson database (expand as needed)
const LESSONS: Record<string, LessonConfig> = {
  's1-numbers-1': s1NumbersLesson1,
  's1-numbers-2': s1NumbersLesson2,
  's1-numbers-3': s1NumbersLesson3,
  's1-numbers-4': s1NumbersLesson4,
  's1-colors-1': s1ColorsLesson1,
  's1-colors-2': s1ColorsLesson2,
  's1-colors-3': s1ColorsLesson3,
}

export function getLessonById(id: string): LessonConfig | null {
  return LESSONS[id] || null
}

export function getAllLessons(): LessonConfig[] {
  return Object.values(LESSONS)
}

export function getLessonsByTheme(theme: string): LessonConfig[] {
  return Object.values(LESSONS)
    .filter(lesson => lesson.theme.toLowerCase() === theme.toLowerCase())
    .sort((a, b) => a.order - b.order)
}

import { LessonConfig } from '@/types'

/**
 * S1-Things Theme Lessons
 * =======================
 * Lesson 1: Basketball, Football, Book (运动和阅读)
 * Lesson 2: Toy, Chair, Table (玩具和家具)
 */

const s1ThingsLesson1: LessonConfig = {
  id: 's1-things-1',
  level: 'S1',
  theme: 'Things',
  title: { en: 'Sports & Books', zh: '运动与书本' },
  description: { en: 'Learn Basketball, Football, Book', zh: '学习 Basketball, Football, Book' },
  targetWords: ['basketball', 'football', 'book'],
  order: 1,
  stages: [
    // Stage 1: Listen-Tap - Basketball
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap Basketball', zh: '点击 Basketball' },
      promptAudio: '/audio/s1/things/prompt-basketball.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'BASKETBALL',
          text: 'Basketball',
          image: '/images/things/basketball.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'FOOTBALL',
          text: 'Football',
          image: '/images/things/football.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'BOOK',
          text: 'Book',
          image: '/images/things/book.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Basketball!', zh: '篮球!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 2: Listen-Tap - Football
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: { en: 'Tap Football', zh: '点击 Football' },
      promptAudio: '/audio/s1/things/prompt-football.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'BASKETBALL',
          text: 'Basketball',
          image: '/images/things/basketball.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'FOOTBALL',
          text: 'Football',
          image: '/images/things/football.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'BOOK',
          text: 'Book',
          image: '/images/things/book.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Football!', zh: '足球!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 3: Listen-Tap - Book
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: { en: 'Tap Book', zh: '点击 Book' },
      promptAudio: '/audio/s1/things/prompt-book.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'BASKETBALL',
          text: 'Basketball',
          image: '/images/things/basketball.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'FOOTBALL',
          text: 'Football',
          image: '/images/things/football.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'BOOK',
          text: 'Book',
          image: '/images/things/book.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Book!', zh: '书!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 4: Multiple Choice - Basketball
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: { en: 'Which is Basketball?', zh: '哪个是 Basketball?' },
      promptAudio: '/audio/s1/things/prompt-which-basketball.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'BASKETBALL',
          text: 'Basketball',
          image: '/images/things/basketball.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'FOOTBALL',
          text: 'Football',
          image: '/images/things/football.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'BOOK',
          text: 'Book',
          image: '/images/things/book.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Basketball!', zh: '篮球!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 5: Drag-Match
    {
      id: 'stage-5',
      type: 'drag-match',
      prompt: { en: 'Drag words to the correct pictures', zh: '拖拽单词到正确的图片' },
      promptAudio: '/audio/s1/things/prompt-match.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'BASKETBALL',
          text: 'Basketball',
          image: '/images/things/basketball.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'FOOTBALL',
          text: 'Football',
          image: '/images/things/football.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'BOOK',
          text: 'Book',
          image: '/images/things/book.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Great job!', zh: '太棒了!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 6: Voice Repeat - Basketball
    {
      id: 'stage-6',
      type: 'voice-repeat',
      prompt: { en: 'Say: Basketball', zh: '跟我说: Basketball' },
      promptAudio: '/audio/s1/things/prompt-say-basketball.mp3',
      targetWords: ['basketball'],
      required: false,
      feedback: {
        correct: {
          message: { en: 'Great job!', zh: '太棒了!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Nice try!', zh: '不错的尝试!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
  ],
  reward: {
    stars: 3,
    coins: 30,
    stickers: ['basketball-star'],
  },
}

const s1ThingsLesson2: LessonConfig = {
  id: 's1-things-2',
  level: 'S1',
  theme: 'Things',
  title: { en: 'Toys & Furniture', zh: '玩具与家具' },
  description: { en: 'Learn Toy, Chair, Table', zh: '学习 Toy, Chair, Table' },
  targetWords: ['toy', 'chair', 'table'],
  order: 2,
  stages: [
    // Stage 1: Listen-Tap - Toy
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap Toy', zh: '点击 Toy' },
      promptAudio: '/audio/s1/things/prompt-toy.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'TOY',
          text: 'Toy',
          image: '/images/things/toy.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'CHAIR',
          text: 'Chair',
          image: '/images/things/chair.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'TABLE',
          text: 'Table',
          image: '/images/things/table.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Toy!', zh: '玩具!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 2: Listen-Tap - Chair
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: { en: 'Tap Chair', zh: '点击 Chair' },
      promptAudio: '/audio/s1/things/prompt-chair.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'TOY',
          text: 'Toy',
          image: '/images/things/toy.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'CHAIR',
          text: 'Chair',
          image: '/images/things/chair.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'TABLE',
          text: 'Table',
          image: '/images/things/table.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Chair!', zh: '椅子!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 3: Listen-Tap - Table
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: { en: 'Tap Table', zh: '点击 Table' },
      promptAudio: '/audio/s1/things/prompt-table.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'TOY',
          text: 'Toy',
          image: '/images/things/toy.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'CHAIR',
          text: 'Chair',
          image: '/images/things/chair.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'TABLE',
          text: 'Table',
          image: '/images/things/table.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Table!', zh: '桌子!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 4: Multiple Choice - Toy
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: { en: 'Which is Toy?', zh: '哪个是 Toy?' },
      promptAudio: '/audio/s1/things/prompt-which-toy.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'TOY',
          text: 'Toy',
          image: '/images/things/toy.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'CHAIR',
          text: 'Chair',
          image: '/images/things/chair.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'TABLE',
          text: 'Table',
          image: '/images/things/table.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Toy!', zh: '玩具!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 5: Multiple Choice - Chair
    {
      id: 'stage-5',
      type: 'multiple-choice',
      prompt: { en: 'Which is Chair?', zh: '哪个是 Chair?' },
      promptAudio: '/audio/s1/things/prompt-which-chair.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'CHAIR',
          text: 'Chair',
          image: '/images/things/chair.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'TABLE',
          text: 'Table',
          image: '/images/things/table.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'TOY',
          text: 'Toy',
          image: '/images/things/toy.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Chair!', zh: '椅子!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 6: Drag-Match
    {
      id: 'stage-6',
      type: 'drag-match',
      prompt: { en: 'Drag words to the correct pictures', zh: '拖拽单词到正确的图片' },
      promptAudio: '/audio/s1/things/prompt-match.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'TOY',
          text: 'Toy',
          image: '/images/things/toy.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'CHAIR',
          text: 'Chair',
          image: '/images/things/chair.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'TABLE',
          text: 'Table',
          image: '/images/things/table.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Great job!', zh: '太棒了!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 7: Voice Repeat - Table
    {
      id: 'stage-7',
      type: 'voice-repeat',
      prompt: { en: 'Say: Table', zh: '跟我说: Table' },
      promptAudio: '/audio/s1/things/prompt-say-table.mp3',
      targetWords: ['table'],
      required: false,
      feedback: {
        correct: {
          message: { en: 'Great job!', zh: '太棒了!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Nice try!', zh: '不错的尝试!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
  ],
  reward: {
    stars: 3,
    coins: 30,
    stickers: ['furniture-master'],
  },
}

export const thingsLessons: LessonConfig[] = [s1ThingsLesson1, s1ThingsLesson2]

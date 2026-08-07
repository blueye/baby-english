import { LessonConfig } from '@/types'

const s1AnimalsLesson1: LessonConfig = {
  id: 's1-animals-1',
  level: 'S1',
  theme: 'Animals',
  title: { en: 'Animals 1', zh: '小动物 1' },
  description: { en: 'Learn animals: hamster, turtle, goldfish', zh: '学习动物: hamster (仓鼠), turtle (乌龟), goldfish (金鱼)' },
  targetWords: ['hamster', 'turtle', 'goldfish'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap hamster', zh: '点击 hamster (仓鼠)' },
      promptAudio: '/audio/s1/animals/find-the-hamster.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'hamster',
          text: 'Hamster',
          image: '/images/animals/hamster.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'turtle',
          text: 'Turtle',
          image: '/images/animals/turtle.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'goldfish',
          text: 'Goldfish',
          image: '/images/animals/goldfish.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent! Hamster!', zh: '太棒了! Hamster!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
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
      prompt: { en: 'Tap turtle', zh: '点击 turtle (乌龟)' },
      promptAudio: '/audio/s1/animals/find-the-turtle.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'hamster',
          text: 'Hamster',
          image: '/images/animals/hamster.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'turtle',
          text: 'Turtle',
          image: '/images/animals/turtle.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'goldfish',
          text: 'Goldfish',
          image: '/images/animals/goldfish.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent! Turtle!', zh: '太棒了! Turtle!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-3',
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/hamster.svg',
      options: [
        {
          id: 'opt-1',
          value: 'hamster',
          text: "It's a hamster",
          audioUrl: '/audio/s1/animals/its-a-hamster.mp3',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'turtle',
          text: "It's a turtle",
          audioUrl: '/audio/s1/animals/its-a-turtle.mp3',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'goldfish',
          text: "It's a goldfish",
          audioUrl: '/audio/s1/animals/its-a-goldfish.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "正确! It's a hamster!",
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen to other options!', zh: '听听其他选项!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-4',
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/turtle.svg',
      options: [
        {
          id: 'opt-1',
          value: 'hamster',
          text: "It's a hamster",
          audioUrl: '/audio/s1/animals/its-a-hamster.mp3',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'turtle',
          text: "It's a turtle",
          audioUrl: '/audio/s1/animals/its-a-turtle.mp3',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'goldfish',
          text: "It's a goldfish",
          audioUrl: '/audio/s1/animals/its-a-goldfish.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "正确! It's a turtle!",
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen to other options!', zh: '听听其他选项!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-5',
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/goldfish.svg',
      options: [
        {
          id: 'opt-1',
          value: 'goldfish',
          text: "It's a goldfish",
          audioUrl: '/audio/s1/animals/its-a-goldfish.mp3',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'turtle',
          text: "It's a turtle",
          audioUrl: '/audio/s1/animals/its-a-turtle.mp3',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'hamster',
          text: "It's a hamster",
          audioUrl: '/audio/s1/animals/its-a-hamster.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "正确! It's a goldfish!",
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen to other options!', zh: '听听其他选项!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-6',
      type: 'voice-repeat',
      prompt: { en: 'Repeat: Hamster, Turtle, Goldfish', zh: '跟读: Hamster, Turtle, Goldfish' },
      promptAudio: '/audio/s1/animals/lesson1-voice-prompt.mp3',
      targetWords: ['hamster', 'turtle', 'goldfish'],
      feedback: {
        correct: {
          message: { en: 'Great pronunciation!', zh: '发音很棒!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Great! 继续加油!', zh: '很好! 继续加油!' },
          audioUrl: '/audio/feedback/good-try.mp3',
        },
      },
      required: false,
    },
  ],
  reward: {
    stars: 3,
    coins: 30,
    stickers: ['sticker-animals-1'],
  },
}

const s1AnimalsLesson2: LessonConfig = {
  id: 's1-animals-2',
  level: 'S1',
  theme: 'Animals',
  title: { en: 'Animals 2', zh: '小动物 2' },
  description: { en: 'Review: hamster, turtle, goldfish', zh: '复习巩固: hamster, turtle, goldfish' },
  targetWords: ['hamster', 'turtle', 'goldfish'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/goldfish.svg',
      options: [
        {
          id: 'opt-1',
          value: 'hamster',
          text: "It's a hamster",
          audioUrl: '/audio/s1/animals/its-a-hamster.mp3',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'goldfish',
          text: "It's a goldfish",
          audioUrl: '/audio/s1/animals/its-a-goldfish.mp3',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'turtle',
          text: "It's a turtle",
          audioUrl: '/audio/s1/animals/its-a-turtle.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent!', zh: '太棒了!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen again!', zh: '再听一听!' },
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
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/hamster.svg',
      options: [
        {
          id: 'opt-1',
          value: 'turtle',
          text: "It's a turtle",
          audioUrl: '/audio/s1/animals/its-a-turtle.mp3',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'hamster',
          text: "It's a hamster",
          audioUrl: '/audio/s1/animals/its-a-hamster.mp3',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'goldfish',
          text: "It's a goldfish",
          audioUrl: '/audio/s1/animals/its-a-goldfish.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent!', zh: '太棒了!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen again!', zh: '再听一听!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-3',
      type: 'drag-match',
      prompt: { en: 'Drag words to match animals', zh: '把单词拖到对应的动物图片上' },
      promptAudio: '/audio/s1/animals/lesson2-drag-prompt.mp3',
      options: [
        {
          id: 'drag-1',
          value: 'hamster',
          text: 'Hamster',
          image: '/images/animals/hamster.svg',
          correct: true,
        },
        {
          id: 'drag-2',
          value: 'turtle',
          text: 'Turtle',
          image: '/images/animals/turtle.svg',
          correct: true,
        },
        {
          id: 'drag-3',
          value: 'goldfish',
          text: 'Goldfish',
          image: '/images/animals/goldfish.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Perfect match!', zh: '完美匹配!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try another spot!', zh: '试试其他位置!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
  ],
  reward: {
    stars: 3,
    coins: 30,
    stickers: ['sticker-animals-2'],
  },
}

const s1AnimalsLesson3: LessonConfig = {
  id: 's1-animals-3',
  level: 'S1',
  theme: 'Animals',
  title: { en: 'Animals 3', zh: '小动物 3' },
  description: { en: 'Practice: hamster, turtle, goldfish', zh: '综合练习: hamster, turtle, goldfish' },
  targetWords: ['hamster', 'turtle', 'goldfish'],
  order: 3,
  stages: [
    {
      id: 'stage-1',
      type: 'multiple-choice',
      prompt: { en: 'Which is turtle?', zh: '哪个是 turtle?' },
      promptAudio: '/audio/s1/animals/which-is-turtle.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'hamster',
          text: 'Hamster',
          image: '/images/animals/hamster.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'turtle',
          text: 'Turtle',
          image: '/images/animals/turtle.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'goldfish',
          text: 'Goldfish',
          image: '/images/animals/goldfish.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Correct!', zh: '正确!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Think again!', zh: '再想想!' },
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
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/turtle.svg',
      options: [
        {
          id: 'opt-1',
          value: 'goldfish',
          text: "It's a goldfish",
          audioUrl: '/audio/s1/animals/its-a-goldfish.mp3',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'turtle',
          text: "It's a turtle",
          audioUrl: '/audio/s1/animals/its-a-turtle.mp3',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'hamster',
          text: "It's a hamster",
          audioUrl: '/audio/s1/animals/its-a-hamster.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Perfect!', zh: '完美!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Listen carefully!', zh: '听听看!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-3',
      type: 'voice-repeat',
      prompt: { en: 'Say the animal you see', zh: '大声说出你看到的动物' },
      promptAudio: '/audio/s1/animals/lesson3-voice-prompt.mp3',
      targetWords: ['hamster', 'turtle', 'goldfish'],
      feedback: {
        correct: {
          message: { en: 'Excellent!', zh: '太棒了!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Keep trying!', zh: '继续努力!' },
          audioUrl: '/audio/feedback/good-try.mp3',
        },
      },
      required: false,
    },
  ],
  reward: {
    stars: 3,
    coins: 35,
    stickers: ['sticker-animals-complete'],
  },
}

const s1AnimalsLesson4: LessonConfig = {
  id: 's1-animals-4',
  level: 'S1',
  theme: 'Animals',
  title: { en: 'Animals 4', zh: '小动物 4' },
  description: { en: 'Learn animals: hippo, elephant, monkey, leopard', zh: '学习动物: hippo (河马), elephant (大象), monkey (猴子), leopard (豹子)' },
  targetWords: ['hippo', 'elephant', 'monkey', 'leopard'],
  order: 4,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap hippo', zh: '点击 hippo (河马)' },
      promptAudio: '/audio/s1/animals/find-the-hippo.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'hippo',
          text: 'Hippo',
          image: '/images/animals/hippo.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'elephant',
          text: 'Elephant',
          image: '/images/animals/elephant.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'monkey',
          text: 'Monkey',
          image: '/images/animals/monkey.svg',
          correct: false,
        },
        {
          id: 'opt-4',
          value: 'leopard',
          text: 'Leopard',
          image: '/images/animals/leopard.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent! Hippo!', zh: '太棒了! Hippo!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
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
      prompt: { en: 'Tap elephant', zh: '点击 elephant (大象)' },
      promptAudio: '/audio/s1/animals/find-the-elephant.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'hippo',
          text: 'Hippo',
          image: '/images/animals/hippo.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'elephant',
          text: 'Elephant',
          image: '/images/animals/elephant.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'leopard',
          text: 'Leopard',
          image: '/images/animals/leopard.svg',
          correct: false,
        },
        {
          id: 'opt-4',
          value: 'monkey',
          text: 'Monkey',
          image: '/images/animals/monkey.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent! Elephant!', zh: '太棒了! Elephant!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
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
      prompt: { en: 'Tap monkey', zh: '点击 monkey (猴子)' },
      promptAudio: '/audio/s1/animals/find-the-monkey.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'monkey',
          text: 'Monkey',
          image: '/images/animals/monkey.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'leopard',
          text: 'Leopard',
          image: '/images/animals/leopard.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'hippo',
          text: 'Hippo',
          image: '/images/animals/hippo.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent! Monkey!', zh: '太棒了! Monkey!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-4',
      type: 'listen-tap',
      prompt: { en: 'Tap leopard', zh: '点击 leopard (豹子)' },
      promptAudio: '/audio/s1/animals/find-the-leopard.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'leopard',
          text: 'Leopard',
          image: '/images/animals/leopard.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'monkey',
          text: 'Monkey',
          image: '/images/animals/monkey.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'elephant',
          text: 'Elephant',
          image: '/images/animals/elephant.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent! Leopard!', zh: '太棒了! Leopard!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-5',
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/hippo.svg',
      options: [
        {
          id: 'opt-1',
          value: 'hippo',
          text: "It's a hippo",
          audioUrl: '/audio/s1/animals/its-a-hippo.mp3',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'elephant',
          text: "It's an elephant",
          audioUrl: '/audio/s1/animals/its-an-elephant.mp3',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'monkey',
          text: "It's a monkey",
          audioUrl: '/audio/s1/animals/its-a-monkey.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "正确! It's a hippo!",
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen to other options!', zh: '听听其他选项!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-6',
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/elephant.svg',
      options: [
        {
          id: 'opt-1',
          value: 'hippo',
          text: "It's a hippo",
          audioUrl: '/audio/s1/animals/its-a-hippo.mp3',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'elephant',
          text: "It's an elephant",
          audioUrl: '/audio/s1/animals/its-an-elephant.mp3',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'leopard',
          text: "It's a leopard",
          audioUrl: '/audio/s1/animals/its-a-leopard.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "正确! It's an elephant!",
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen to other options!', zh: '听听其他选项!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-7',
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/monkey.svg',
      options: [
        {
          id: 'opt-1',
          value: 'monkey',
          text: "It's a monkey",
          audioUrl: '/audio/s1/animals/its-a-monkey.mp3',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'leopard',
          text: "It's a leopard",
          audioUrl: '/audio/s1/animals/its-a-leopard.mp3',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'hippo',
          text: "It's a hippo",
          audioUrl: '/audio/s1/animals/its-a-hippo.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "正确! It's a monkey!",
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen to other options!', zh: '听听其他选项!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-8',
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/leopard.svg',
      options: [
        {
          id: 'opt-1',
          value: 'leopard',
          text: "It's a leopard",
          audioUrl: '/audio/s1/animals/its-a-leopard.mp3',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'monkey',
          text: "It's a monkey",
          audioUrl: '/audio/s1/animals/its-a-monkey.mp3',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'elephant',
          text: "It's an elephant",
          audioUrl: '/audio/s1/animals/its-an-elephant.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "正确! It's a leopard!",
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen to other options!', zh: '听听其他选项!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    {
      id: 'stage-9',
      type: 'drag-match',
      prompt: { en: 'Drag words to match animals', zh: '把单词拖到对应的动物图片' },
      promptAudio: '/audio/s1/animals/drag-animals-prompt.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'hippo',
          text: 'Hippo',
          image: '/images/animals/hippo.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'elephant',
          text: 'Elephant',
          image: '/images/animals/elephant.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'monkey',
          text: 'Monkey',
          image: '/images/animals/monkey.svg',
          correct: true,
        },
        {
          id: 'opt-4',
          value: 'leopard',
          text: 'Leopard',
          image: '/images/animals/leopard.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Correct match!', zh: '匹配正确!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try it!', zh: '试试看!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-10',
      type: 'voice-repeat',
      prompt: { en: 'Repeat: Hippo, Elephant, Monkey, Leopard', zh: '跟读: Hippo, Elephant, Monkey, Leopard' },
      promptAudio: '/audio/s1/animals/lesson4-voice-prompt.mp3',
      targetWords: ['hippo', 'elephant', 'monkey', 'leopard'],
      feedback: {
        correct: {
          message: { en: 'Excellent!', zh: '太棒了!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Keep trying!', zh: '继续努力!' },
          audioUrl: '/audio/feedback/good-try.mp3',
        },
      },
      required: false,
    },
  ],
  reward: {
    stars: 3,
    coins: 40,
    stickers: ['sticker-animals-wild'],
  },
}

export const animalsLessons: LessonConfig[] = [
  s1AnimalsLesson1,
  s1AnimalsLesson2,
  s1AnimalsLesson3,
  s1AnimalsLesson4,
]

import { LessonConfig } from '@/types'

const s1AnimalsLesson1: LessonConfig = {
  id: 's1-animals-1',
  level: 'S1',
  theme: 'Animals',
  title: '小动物 1',
  description: '学习动物: hamster (仓鼠), turtle (乌龟), goldfish (金鱼)',
  targetWords: ['hamster', 'turtle', 'goldfish'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 hamster (仓鼠)',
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
          message: '太棒了! Hamster!',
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
      prompt: '点击 turtle (乌龟)',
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
          message: '太棒了! Turtle!',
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
          message: '听听其他选项!',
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
          message: '听听其他选项!',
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
          message: '听听其他选项!',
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
      prompt: '跟读: Hamster, Turtle, Goldfish',
      promptAudio: '/audio/s1/animals/lesson1-voice-prompt.mp3',
      targetWords: ['hamster', 'turtle', 'goldfish'],
      feedback: {
        correct: {
          message: '发音很棒!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '很好! 继续加油!',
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
  title: '小动物 2',
  description: '复习巩固: hamster, turtle, goldfish',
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
          message: '太棒了!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再听一听!',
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
          message: '太棒了!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再听一听!',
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
      prompt: '把单词拖到对应的动物图片上',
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
          message: '完美匹配!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '试试其他位置!',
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
  title: '小动物 3',
  description: '综合练习: hamster, turtle, goldfish',
  targetWords: ['hamster', 'turtle', 'goldfish'],
  order: 3,
  stages: [
    {
      id: 'stage-1',
      type: 'multiple-choice',
      prompt: '哪个是 turtle?',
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
          message: '正确!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再想想!',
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
          message: '完美!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '听听看!',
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
      prompt: '大声说出你看到的动物',
      promptAudio: '/audio/s1/animals/lesson3-voice-prompt.mp3',
      targetWords: ['hamster', 'turtle', 'goldfish'],
      feedback: {
        correct: {
          message: '太棒了!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '继续努力!',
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
  title: '小动物 4',
  description: '学习动物: hippo (河马), elephant (大象), monkey (猴子), leopard (豹子)',
  targetWords: ['hippo', 'elephant', 'monkey', 'leopard'],
  order: 4,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 hippo (河马)',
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
      ],
      feedback: {
        correct: {
          message: '太棒了! Hippo!',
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
      prompt: '点击 elephant (大象)',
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
      ],
      feedback: {
        correct: {
          message: '太棒了! Elephant!',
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
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击 monkey (猴子)',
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
          message: '太棒了! Monkey!',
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
      id: 'stage-4',
      type: 'listen-tap',
      prompt: '点击 leopard (豹子)',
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
          message: '太棒了! Leopard!',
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
          message: '听听其他选项!',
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
          message: '听听其他选项!',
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
          message: '听听其他选项!',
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
          message: '听听其他选项!',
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
      prompt: '把单词拖到对应的动物图片',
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
          message: '匹配正确!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '试试看!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-10',
      type: 'voice-repeat',
      prompt: '跟读: Hippo, Elephant, Monkey, Leopard',
      promptAudio: '/audio/s1/animals/lesson4-voice-prompt.mp3',
      targetWords: ['hippo', 'elephant', 'monkey', 'leopard'],
      feedback: {
        correct: {
          message: '太棒了!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '继续努力!',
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

import { LessonConfig } from '@/types'

const s1FruitsLesson1: LessonConfig = {
  id: 's1-fruits-1',
  level: 'S1',
  theme: 'Fruits',
  title: { en: 'Fruits 1', zh: '水果 1' },
  description: { en: 'Learn fruits: apple, banana, orange', zh: '学习水果: apple, banana, orange' },
  targetWords: ['apple', 'banana', 'orange'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap apple', zh: '点击 apple (苹果)' },
      promptAudio: '/audio/s1/fruits/prompt-apple.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'apple',
          text: 'Apple',
          image: '/images/fruits/apple.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'banana',
          text: 'Banana',
          image: '/images/fruits/banana.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'orange',
          text: 'Orange',
          image: '/images/fruits/orange.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "太棒了! It's an apple!",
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
      prompt: { en: 'Tap banana', zh: '点击 banana (香蕉)' },
      promptAudio: '/audio/s1/fruits/prompt-banana.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'apple',
          text: 'Apple',
          image: '/images/fruits/apple.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'banana',
          text: 'Banana',
          image: '/images/fruits/banana.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'orange',
          text: 'Orange',
          image: '/images/fruits/orange.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "很好! It's a banana!",
          audioUrl: '/audio/feedback/great.mp3',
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
      id: 'stage-3',
      type: 'listen-tap',
      prompt: { en: 'Tap orange', zh: '点击 orange (橙子)' },
      promptAudio: '/audio/s1/fruits/prompt-orange.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'apple',
          text: 'Apple',
          image: '/images/fruits/apple.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'banana',
          text: 'Banana',
          image: '/images/fruits/banana.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'orange',
          text: 'Orange',
          image: '/images/fruits/orange.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: "棒极了! It's an orange!",
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Keep going!', zh: '加油!' },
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
      type: 'multiple-choice',
      prompt: { en: 'Which one is a banana?', zh: '哪个是香蕉?' },
      promptAudio: '/audio/s1/fruits/question-banana.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'apple',
          text: 'Apple',
          image: '/images/fruits/apple.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'banana',
          text: 'Banana',
          image: '/images/fruits/banana.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'orange',
          text: 'Orange',
          image: '/images/fruits/orange.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Correct! Banana is yellow!', zh: '正确! Banana is yellow!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试试!' },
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
      type: 'multiple-choice',
      prompt: { en: "What's this fruit?", zh: '这是什么水果?' },
      promptAudio: '/audio/s1/fruits/question-whats-this-apple.mp3',
      promptImage: '/images/fruits/apple.svg',
      options: [
        {
          id: 'opt-1',
          value: 'apple',
          text: "It's an apple",
          audioUrl: '/audio/s1/fruits/sentence-its-an-apple.mp3',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'banana',
          text: "It's a banana",
          audioUrl: '/audio/s1/fruits/sentence-its-a-banana.mp3',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'orange',
          text: "It's an orange",
          audioUrl: '/audio/s1/fruits/sentence-its-an-orange.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Correct! This is an apple!', zh: '正确! This is an apple!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen to the hint~', zh: '再听听提示~' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: { after: 2, type: 'highlight' },
    },
  ],
  reward: {
    stars: 3,
    coins: 30,
    stickers: ['sticker-fruits-1'],
  },
}

const s1FruitsLesson2: LessonConfig = {
  id: 's1-fruits-2',
  level: 'S1',
  theme: 'Fruits',
  title: { en: 'Fruits 2', zh: '水果 2' },
  description: { en: 'Learn fruits: grape, watermelon, strawberry', zh: '学习水果: grape, watermelon, strawberry' },
  targetWords: ['grape', 'watermelon', 'strawberry'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap grape', zh: '点击 grape (葡萄)' },
      promptAudio: '/audio/s1/fruits/prompt-grape.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'grape',
          text: 'Grape',
          image: '/images/fruits/grape.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'watermelon',
          text: 'Watermelon',
          image: '/images/fruits/watermelon.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'strawberry',
          text: 'Strawberry',
          image: '/images/fruits/strawberry.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "太棒了! It's a grape!",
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
      prompt: { en: 'Tap watermelon', zh: '点击 watermelon (西瓜)' },
      promptAudio: '/audio/s1/fruits/prompt-watermelon.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'grape',
          text: 'Grape',
          image: '/images/fruits/grape.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'watermelon',
          text: 'Watermelon',
          image: '/images/fruits/watermelon.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'strawberry',
          text: 'Strawberry',
          image: '/images/fruits/strawberry.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "很好! It's a watermelon!",
          audioUrl: '/audio/feedback/great.mp3',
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
      id: 'stage-3',
      type: 'listen-tap',
      prompt: { en: 'Tap strawberry', zh: '点击 strawberry (草莓)' },
      promptAudio: '/audio/s1/fruits/prompt-strawberry.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'grape',
          text: 'Grape',
          image: '/images/fruits/grape.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'watermelon',
          text: 'Watermelon',
          image: '/images/fruits/watermelon.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'strawberry',
          text: 'Strawberry',
          image: '/images/fruits/strawberry.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: "棒极了! It's a strawberry!",
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Keep going!', zh: '加油!' },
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
      type: 'multiple-choice',
      prompt: { en: 'Which one is big and green?', zh: '哪个又大又绿?' },
      promptAudio: '/audio/s1/fruits/question-watermelon.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'grape',
          text: 'Grape',
          image: '/images/fruits/grape.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'watermelon',
          text: 'Watermelon',
          image: '/images/fruits/watermelon.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'strawberry',
          text: 'Strawberry',
          image: '/images/fruits/strawberry.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Correct! Watermelon is big!', zh: '正确! Watermelon is big!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试试!' },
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
      type: 'multiple-choice',
      prompt: { en: "What's this fruit?", zh: '这是什么水果?' },
      promptAudio: '/audio/s1/fruits/question-whats-this-grape.mp3',
      promptImage: '/images/fruits/grape.svg',
      options: [
        {
          id: 'opt-1',
          value: 'grape',
          text: "It's a grape",
          audioUrl: '/audio/s1/fruits/sentence-its-a-grape.mp3',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'watermelon',
          text: "It's a watermelon",
          audioUrl: '/audio/s1/fruits/sentence-its-a-watermelon.mp3',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'strawberry',
          text: "It's a strawberry",
          audioUrl: '/audio/s1/fruits/sentence-its-a-strawberry.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent! Grape!', zh: '太棒了! Grape!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen again~', zh: '再听一听~' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: { after: 2, type: 'highlight' },
    },
  ],
  reward: {
    stars: 3,
    coins: 30,
    stickers: ['sticker-fruits-2'],
  },
}

const s1FruitsLesson3: LessonConfig = {
  id: 's1-fruits-3',
  level: 'S1',
  theme: 'Fruits',
  title: { en: 'Fruits 3', zh: '水果 3' },
  description: { en: 'Learn fruits: pear, peach, mango', zh: '学习水果: pear, peach, mango' },
  targetWords: ['pear', 'peach', 'mango'],
  order: 3,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap pear', zh: '点击 pear (梨)' },
      promptAudio: '/audio/s1/fruits/prompt-pear.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'pear',
          text: 'Pear',
          image: '/images/fruits/pear.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'peach',
          text: 'Peach',
          image: '/images/fruits/peach.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'mango',
          text: 'Mango',
          image: '/images/fruits/mango.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "太棒了! It's a pear!",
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
      prompt: { en: 'Tap peach', zh: '点击 peach (桃子)' },
      promptAudio: '/audio/s1/fruits/prompt-peach.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'pear',
          text: 'Pear',
          image: '/images/fruits/pear.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'peach',
          text: 'Peach',
          image: '/images/fruits/peach.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'mango',
          text: 'Mango',
          image: '/images/fruits/mango.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "很好! It's a peach!",
          audioUrl: '/audio/feedback/great.mp3',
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
      id: 'stage-3',
      type: 'listen-tap',
      prompt: { en: 'Tap mango', zh: '点击 mango (芒果)' },
      promptAudio: '/audio/s1/fruits/prompt-mango.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'pear',
          text: 'Pear',
          image: '/images/fruits/pear.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'peach',
          text: 'Peach',
          image: '/images/fruits/peach.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'mango',
          text: 'Mango',
          image: '/images/fruits/mango.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: "棒极了! It's a mango!",
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Keep going!', zh: '加油!' },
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
      type: 'multiple-choice',
      prompt: { en: 'Which one is sweet and orange?', zh: '哪个甜甜的橙色水果?' },
      promptAudio: '/audio/s1/fruits/question-mango.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'pear',
          text: 'Pear',
          image: '/images/fruits/pear.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'peach',
          text: 'Peach',
          image: '/images/fruits/peach.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'mango',
          text: 'Mango',
          image: '/images/fruits/mango.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Correct! Mango is sweet!', zh: '正确! Mango is sweet!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试试!' },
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
      type: 'multiple-choice',
      prompt: { en: "What's this fruit?", zh: '这是什么水果?' },
      promptAudio: '/audio/s1/fruits/question-whats-this-pear.mp3',
      promptImage: '/images/fruits/pear.svg',
      options: [
        {
          id: 'opt-1',
          value: 'pear',
          text: "It's a pear",
          audioUrl: '/audio/s1/fruits/sentence-its-a-pear.mp3',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'peach',
          text: "It's a peach",
          audioUrl: '/audio/s1/fruits/sentence-its-a-peach.mp3',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'mango',
          text: "It's a mango",
          audioUrl: '/audio/s1/fruits/sentence-its-a-mango.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Correct! Pear!', zh: '正确! Pear!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again~', zh: '再试试~' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: { after: 2, type: 'highlight' },
    },
  ],
  reward: {
    stars: 3,
    coins: 30,
    stickers: ['sticker-fruits-3'],
  },
}

const s1FruitsLesson4: LessonConfig = {
  id: 's1-fruits-4',
  level: 'S1',
  theme: 'Fruits',
  title: { en: 'Fruits 4', zh: '水果 4' },
  description: { en: 'Learn fruits: kiwi, blueberry, melon', zh: '学习水果: kiwi, blueberry, melon' },
  targetWords: ['kiwi', 'blueberry', 'melon'],
  order: 4,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap kiwi', zh: '点击 kiwi (奇异果)' },
      promptAudio: '/audio/s1/fruits/prompt-kiwi.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'kiwi',
          text: 'Kiwi',
          image: '/images/fruits/kiwi.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'blueberry',
          text: 'Blueberry',
          image: '/images/fruits/blueberry.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'melon',
          text: 'Melon',
          image: '/images/fruits/melon.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "太棒了! It's a kiwi!",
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
      prompt: { en: 'Tap blueberry', zh: '点击 blueberry (蓝莓)' },
      promptAudio: '/audio/s1/fruits/prompt-blueberry.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'kiwi',
          text: 'Kiwi',
          image: '/images/fruits/kiwi.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'blueberry',
          text: 'Blueberry',
          image: '/images/fruits/blueberry.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'melon',
          text: 'Melon',
          image: '/images/fruits/melon.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: "很好! It's a blueberry!",
          audioUrl: '/audio/feedback/great.mp3',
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
      id: 'stage-3',
      type: 'listen-tap',
      prompt: { en: 'Tap melon', zh: '点击 melon (甜瓜)' },
      promptAudio: '/audio/s1/fruits/prompt-melon.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'kiwi',
          text: 'Kiwi',
          image: '/images/fruits/kiwi.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'blueberry',
          text: 'Blueberry',
          image: '/images/fruits/blueberry.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'melon',
          text: 'Melon',
          image: '/images/fruits/melon.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: "棒极了! It's a melon!",
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Keep going!', zh: '加油!' },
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
      type: 'multiple-choice',
      prompt: { en: 'Which one is green inside?', zh: '哪个里面是绿色的?' },
      promptAudio: '/audio/s1/fruits/question-kiwi.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'kiwi',
          text: 'Kiwi',
          image: '/images/fruits/kiwi.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'blueberry',
          text: 'Blueberry',
          image: '/images/fruits/blueberry.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'melon',
          text: 'Melon',
          image: '/images/fruits/melon.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Correct! Kiwi has green inside!', zh: '正确! Kiwi has green inside!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试试!' },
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
      type: 'multiple-choice',
      prompt: { en: "What's this fruit?", zh: '这是什么水果?' },
      promptAudio: '/audio/s1/fruits/question-whats-this-kiwi.mp3',
      promptImage: '/images/fruits/kiwi.svg',
      options: [
        {
          id: 'opt-1',
          value: 'kiwi',
          text: "It's a kiwi",
          audioUrl: '/audio/s1/fruits/sentence-its-a-kiwi.mp3',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'blueberry',
          text: "It's a blueberry",
          audioUrl: '/audio/s1/fruits/sentence-its-a-blueberry.mp3',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'melon',
          text: "It's a melon",
          audioUrl: '/audio/s1/fruits/sentence-its-a-melon.mp3',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Correct! Kiwi!', zh: '正确! Kiwi!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen to the hint~', zh: '再听听提示~' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: { after: 2, type: 'highlight' },
    },
  ],
  reward: {
    stars: 3,
    coins: 30,
    stickers: ['sticker-fruits-4'],
  },
}

export const fruitsLessons: LessonConfig[] = [
  s1FruitsLesson1,
  s1FruitsLesson2,
  s1FruitsLesson3,
  s1FruitsLesson4,
]

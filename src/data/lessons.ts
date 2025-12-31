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

// S1 Colors Lesson 2: More Colors (Green, Orange, Purple, Brown)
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

// S1 Animals Lesson 1 - Hamster, Turtle, Goldfish Introduction
const s1AnimalsLesson1: LessonConfig = {
  id: 's1-animals-1',
  level: 'S1',
  theme: 'Animals',
  title: '小动物 1',
  description: '学习动物: hamster (仓鼠), turtle (乌龟), goldfish (金鱼)',
  targetWords: ['hamster', 'turtle', 'goldfish'],
  order: 1,
  stages: [
    // Stage 1: Listen and learn - Hamster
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
    // Stage 2: Listen and learn - Turtle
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
    // Stage 3: NEW INTERACTION - Animal Identification with full sentences
    {
      id: 'stage-3',
      type: 'animal-identification',
      prompt: "What's this animal?",
      promptAudio: '/audio/s1/animals/what-is-this-animal.mp3',
      promptImage: '/images/animals/hamster.svg', // Show hamster image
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
          message: '正确! It\'s a hamster!',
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
    // Stage 4: Animal Identification - Turtle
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
          message: '正确! It\'s a turtle!',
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
    // Stage 5: Animal Identification - Goldfish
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
          message: '正确! It\'s a goldfish!',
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
    // Stage 6: Voice repeat (optional)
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

// S1 Animals Lesson 2 - Review and Practice
const s1AnimalsLesson2: LessonConfig = {
  id: 's1-animals-2',
  level: 'S1',
  theme: 'Animals',
  title: '小动物 2',
  description: '复习巩固: hamster, turtle, goldfish',
  targetWords: ['hamster', 'turtle', 'goldfish'],
  order: 2,
  stages: [
    // Stage 1: Multiple animal identifications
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
    // Stage 3: Drag and match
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

// S1 Animals Lesson 3 - Advanced Practice
const s1AnimalsLesson3: LessonConfig = {
  id: 's1-animals-3',
  level: 'S1',
  theme: 'Animals',
  title: '小动物 3',
  description: '综合练习: hamster, turtle, goldfish',
  targetWords: ['hamster', 'turtle', 'goldfish'],
  order: 3,
  stages: [
    // Multiple choice with all three animals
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
    // Voice repeat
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

// S1 Animals Lesson 4 - Hippo, Elephant, Monkey, Leopard Introduction
const s1AnimalsLesson4: LessonConfig = {
  id: 's1-animals-4',
  level: 'S1',
  theme: 'Animals',
  title: '小动物 4',
  description: '学习动物: hippo (河马), elephant (大象), monkey (猴子), leopard (豹子)',
  targetWords: ['hippo', 'elephant', 'monkey', 'leopard'],
  order: 4,
  stages: [
    // Stage 1: Listen and learn - Hippo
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
    // Stage 2: Listen and learn - Elephant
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
    // Stage 3: Listen and learn - Monkey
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
    // Stage 4: Listen and learn - Leopard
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
    // Stage 5: Animal Identification - Hippo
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
          message: '正确! It\'s a hippo!',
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
    // Stage 6: Animal Identification - Elephant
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
          message: '正确! It\'s an elephant!',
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
    // Stage 7: Animal Identification - Monkey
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
          message: '正确! It\'s a monkey!',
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
    // Stage 8: Animal Identification - Leopard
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
          message: '正确! It\'s a leopard!',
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
    // Stage 9: Drag and Match - All four animals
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
    // Stage 10: Voice repeat (optional)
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

// ==================== S1 Farm Lessons ====================

// S1 Farm Lesson 1: Cow, Pig, Sheep
const s1FarmLesson1: LessonConfig = {
  id: 's1-farm-1',
  level: 'S1',
  theme: 'Farm',
  title: '农场动物 1',
  description: '学习农场动物: cow, pig, sheep',
  targetWords: ['cow', 'pig', 'sheep'],
  order: 1,
  stages: [
    // Stage 1: Listen & Tap - Cow
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 cow (奶牛)',
      promptAudio: '/audio/s1/farm/prompt-cow.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'cow',
          text: 'Cow',
          image: '/images/farm/cow.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'pig',
          text: 'Pig',
          image: '/images/farm/pig.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'sheep',
          text: 'Sheep',
          image: '/images/farm/sheep.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '太棒了! It\'s a cow!',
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
    // Stage 2: Listen & Tap - Pig
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: '点击 pig (猪)',
      promptAudio: '/audio/s1/farm/prompt-pig.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'cow',
          text: 'Cow',
          image: '/images/farm/cow.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'pig',
          text: 'Pig',
          image: '/images/farm/pig.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'sheep',
          text: 'Sheep',
          image: '/images/farm/sheep.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '正确! It\'s a pig!',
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
    // Stage 3: Listen & Tap - Sheep
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击 sheep (绵羊)',
      promptAudio: '/audio/s1/farm/prompt-sheep.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'cow',
          text: 'Cow',
          image: '/images/farm/cow.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'pig',
          text: 'Pig',
          image: '/images/farm/pig.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'sheep',
          text: 'Sheep',
          image: '/images/farm/sheep.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '太好了! It\'s a sheep!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '试试其他选项!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 4: Multiple Choice Review - Mix all three
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: '哪个是 pig?',
      promptAudio: '/audio/s1/farm/which-pig.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'cow',
          text: 'Cow',
          image: '/images/farm/cow.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'pig',
          text: 'Pig',
          image: '/images/farm/pig.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'sheep',
          text: 'Sheep',
          image: '/images/farm/sheep.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '完美!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '听听声音提示!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 5: Drag and Match
    {
      id: 'stage-5',
      type: 'drag-match',
      prompt: '把单词拖到对应的动物',
      promptAudio: '/audio/s1/farm/drag-animals-prompt.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'cow',
          text: 'Cow',
          image: '/images/farm/cow.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'pig',
          text: 'Pig',
          image: '/images/farm/pig.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'sheep',
          text: 'Sheep',
          image: '/images/farm/sheep.svg',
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
    // Stage 6: Voice repeat (optional)
    {
      id: 'stage-6',
      type: 'voice-repeat',
      prompt: '跟读: Cow, Pig, Sheep',
      promptAudio: '/audio/s1/farm/lesson1-voice-prompt.mp3',
      targetWords: ['cow', 'pig', 'sheep'],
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
    coins: 30,
    stickers: ['sticker-farm-1'],
  },
}

// S1 Farm Lesson 2: Horse, Chicken, Duck
const s1FarmLesson2: LessonConfig = {
  id: 's1-farm-2',
  level: 'S1',
  theme: 'Farm',
  title: '农场动物 2',
  description: '学习更多农场动物: horse, chicken, duck',
  targetWords: ['horse', 'chicken', 'duck'],
  order: 2,
  stages: [
    // Stage 1: Listen & Tap - Horse
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 horse (马)',
      promptAudio: '/audio/s1/farm/prompt-horse.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'horse',
          text: 'Horse',
          image: '/images/farm/horse.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'chicken',
          text: 'Chicken',
          image: '/images/farm/chicken.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'duck',
          text: 'Duck',
          image: '/images/farm/duck.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '太棒了! It\'s a horse!',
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
    // Stage 2: Listen & Tap - Chicken
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: '点击 chicken (鸡)',
      promptAudio: '/audio/s1/farm/prompt-chicken.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'horse',
          text: 'Horse',
          image: '/images/farm/horse.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'chicken',
          text: 'Chicken',
          image: '/images/farm/chicken.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'duck',
          text: 'Duck',
          image: '/images/farm/duck.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '正确! It\'s a chicken!',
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
    // Stage 3: Listen & Tap - Duck
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击 duck (鸭子)',
      promptAudio: '/audio/s1/farm/prompt-duck.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'horse',
          text: 'Horse',
          image: '/images/farm/horse.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'chicken',
          text: 'Chicken',
          image: '/images/farm/chicken.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'duck',
          text: 'Duck',
          image: '/images/farm/duck.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '太好了! It\'s a duck!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '试试其他选项!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 4: Multiple Choice Review
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: '哪个是 chicken?',
      promptAudio: '/audio/s1/farm/which-chicken.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'horse',
          text: 'Horse',
          image: '/images/farm/horse.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'chicken',
          text: 'Chicken',
          image: '/images/farm/chicken.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'duck',
          text: 'Duck',
          image: '/images/farm/duck.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '完美!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '听听声音提示!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 5: Mixed review with previous lesson
    {
      id: 'stage-5',
      type: 'multiple-choice',
      prompt: '找一找 duck',
      promptAudio: '/audio/s1/farm/find-duck.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'cow',
          text: 'Cow',
          image: '/images/farm/cow.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'horse',
          text: 'Horse',
          image: '/images/farm/horse.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'duck',
          text: 'Duck',
          image: '/images/farm/duck.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '你记住了!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '仔细听!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 6: Drag and Match
    {
      id: 'stage-6',
      type: 'drag-match',
      prompt: '把单词拖到对应的动物',
      promptAudio: '/audio/s1/farm/drag-animals-prompt.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'horse',
          text: 'Horse',
          image: '/images/farm/horse.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'chicken',
          text: 'Chicken',
          image: '/images/farm/chicken.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'duck',
          text: 'Duck',
          image: '/images/farm/duck.svg',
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
    // Stage 7: Voice repeat (optional)
    {
      id: 'stage-7',
      type: 'voice-repeat',
      prompt: '跟读: Horse, Chicken, Duck',
      promptAudio: '/audio/s1/farm/lesson2-voice-prompt.mp3',
      targetWords: ['horse', 'chicken', 'duck'],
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
    stickers: ['sticker-farm-2'],
  },
}

// S1 Farm Lesson 3: Animal Sounds (Moo, Oink, Baa)
const s1FarmLesson3: LessonConfig = {
  id: 's1-farm-3',
  level: 'S1',
  theme: 'Farm',
  title: '农场动物叫声',
  description: '学习动物叫声: moo, oink, baa',
  targetWords: ['moo', 'oink', 'baa'],
  order: 3,
  stages: [
    // Stage 1: Listen to cow sound and identify
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '听! 这是什么动物的叫声?',
      promptAudio: '/audio/s1/farm/sound-moo.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'cow',
          text: 'Cow - Moo',
          image: '/images/farm/cow.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'pig',
          text: 'Pig - Oink',
          image: '/images/farm/pig.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'sheep',
          text: 'Sheep - Baa',
          image: '/images/farm/sheep.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '对了! The cow says moo!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再听一遍!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 2: Listen to pig sound
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: '听! 这是什么动物的叫声?',
      promptAudio: '/audio/s1/farm/sound-oink.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'cow',
          text: 'Cow - Moo',
          image: '/images/farm/cow.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'pig',
          text: 'Pig - Oink',
          image: '/images/farm/pig.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'sheep',
          text: 'Sheep - Baa',
          image: '/images/farm/sheep.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '正确! The pig says oink!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再听一遍!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 3: Listen to sheep sound
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '听! 这是什么动物的叫声?',
      promptAudio: '/audio/s1/farm/sound-baa.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'cow',
          text: 'Cow - Moo',
          image: '/images/farm/cow.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'pig',
          text: 'Pig - Oink',
          image: '/images/farm/pig.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'sheep',
          text: 'Sheep - Baa',
          image: '/images/farm/sheep.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '太好了! The sheep says baa!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再听一遍!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 4: Question format - What does the cow say?
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: 'What does the cow say?',
      promptAudio: '/audio/s1/farm/what-cow-say.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'moo',
          text: 'Moo',
          image: '/images/farm/cow.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'oink',
          text: 'Oink',
          image: '/images/farm/pig.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'baa',
          text: 'Baa',
          image: '/images/farm/sheep.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '完美! Moo!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '想想奶牛的叫声!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 5: What does the pig say?
    {
      id: 'stage-5',
      type: 'multiple-choice',
      prompt: 'What does the pig say?',
      promptAudio: '/audio/s1/farm/what-pig-say.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'moo',
          text: 'Moo',
          image: '/images/farm/cow.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'oink',
          text: 'Oink',
          image: '/images/farm/pig.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'baa',
          text: 'Baa',
          image: '/images/farm/sheep.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '对了! Oink oink!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '想想小猪的叫声!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 6: Match animals to their sounds
    {
      id: 'stage-6',
      type: 'drag-match',
      prompt: '把动物和它们的叫声配对',
      promptAudio: '/audio/s1/farm/match-sounds-prompt.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'cow-moo',
          text: 'Moo',
          image: '/images/farm/cow.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'pig-oink',
          text: 'Oink',
          image: '/images/farm/pig.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'sheep-baa',
          text: 'Baa',
          image: '/images/farm/sheep.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: { 
          message: '完美匹配!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: { 
          message: '再试试!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    // Stage 7: Review all animals learned
    {
      id: 'stage-7',
      type: 'multiple-choice',
      prompt: '在农场上有什么? (What\'s on the farm?)',
      promptAudio: '/audio/s1/farm/whats-on-farm.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'horse',
          text: 'Horse',
          image: '/images/farm/horse.svg',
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
          message: '对! A horse is on the farm!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '哪个动物住在农场?',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 8: Voice repeat (optional)
    {
      id: 'stage-8',
      type: 'voice-repeat',
      prompt: '跟读动物叫声: Moo, Oink, Baa',
      promptAudio: '/audio/s1/farm/lesson3-voice-prompt.mp3',
      targetWords: ['moo', 'oink', 'baa'],
      feedback: {
        correct: {
          message: '太有趣了!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '继续练习!',
          audioUrl: '/audio/feedback/good-try.mp3',
        },
      },
      required: false,
    },
  ],
  reward: {
    stars: 3,
    coins: 40,
    stickers: ['sticker-farm-sounds'],
  },
}

// ========================================
// S1 Fruits Theme - 12 common fruits (4 lessons × 3 fruits)
// ========================================

const s1FruitsLesson1: LessonConfig = {
  id: 's1-fruits-1',
  level: 'S1',
  theme: 'Fruits',
  title: '水果 1',
  description: '学习水果: apple, banana, orange',
  targetWords: ['apple', 'banana', 'orange'],
  order: 1,
  stages: [
    // Stage 1: Listen & Tap - Apple
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 apple (苹果)',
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
          message: '太棒了! It\'s an apple!',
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
    // Stage 2: Listen & Tap - Banana
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: '点击 banana (香蕉)',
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
          message: '很好! It\'s a banana!',
          audioUrl: '/audio/feedback/great.mp3',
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
    // Stage 3: Listen & Tap - Orange
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击 orange (橙子)',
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
          message: '棒极了! It\'s an orange!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '加油!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 4: Multiple Choice - Review all three
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: 'Which one is a banana?',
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
          message: '正确! Banana is yellow!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试试!',
          audioUrl: '/audio/feedback/try-again.mp3',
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
    stickers: ['sticker-fruits-1'],
  },
}

const s1FruitsLesson2: LessonConfig = {
  id: 's1-fruits-2',
  level: 'S1',
  theme: 'Fruits',
  title: '水果 2',
  description: '学习水果: grape, watermelon, strawberry',
  targetWords: ['grape', 'watermelon', 'strawberry'],
  order: 2,
  stages: [
    // Stage 1: Listen & Tap - Grape
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 grape (葡萄)',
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
          message: '太棒了! It\'s a grape!',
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
    // Stage 2: Listen & Tap - Watermelon
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: '点击 watermelon (西瓜)',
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
          message: '很好! It\'s a watermelon!',
          audioUrl: '/audio/feedback/great.mp3',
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
    // Stage 3: Listen & Tap - Strawberry
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击 strawberry (草莓)',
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
          message: '棒极了! It\'s a strawberry!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '加油!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 4: Multiple Choice - Review
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: 'Which one is big and green?',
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
          message: '正确! Watermelon is big!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试试!',
          audioUrl: '/audio/feedback/try-again.mp3',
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
    stickers: ['sticker-fruits-2'],
  },
}

const s1FruitsLesson3: LessonConfig = {
  id: 's1-fruits-3',
  level: 'S1',
  theme: 'Fruits',
  title: '水果 3',
  description: '学习水果: pear, peach, mango',
  targetWords: ['pear', 'peach', 'mango'],
  order: 3,
  stages: [
    // Stage 1: Listen & Tap - Pear
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 pear (梨)',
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
          message: '太棒了! It\'s a pear!',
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
    // Stage 2: Listen & Tap - Peach
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: '点击 peach (桃子)',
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
          message: '很好! It\'s a peach!',
          audioUrl: '/audio/feedback/great.mp3',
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
    // Stage 3: Listen & Tap - Mango
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击 mango (芒果)',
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
          message: '棒极了! It\'s a mango!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '加油!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 4: Multiple Choice - Review
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: 'Which one is sweet and orange?',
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
          message: '正确! Mango is sweet!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试试!',
          audioUrl: '/audio/feedback/try-again.mp3',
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
    stickers: ['sticker-fruits-3'],
  },
}

const s1FruitsLesson4: LessonConfig = {
  id: 's1-fruits-4',
  level: 'S1',
  theme: 'Fruits',
  title: '水果 4',
  description: '学习水果: lemon, pineapple, cherry',
  targetWords: ['lemon', 'pineapple', 'cherry'],
  order: 4,
  stages: [
    // Stage 1: Listen & Tap - Lemon
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 lemon (柠檬)',
      promptAudio: '/audio/s1/fruits/prompt-lemon.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'lemon',
          text: 'Lemon',
          image: '/images/fruits/lemon.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'pineapple',
          text: 'Pineapple',
          image: '/images/fruits/pineapple.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'cherry',
          text: 'Cherry',
          image: '/images/fruits/cherry.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '太棒了! It\'s a lemon!',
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
    // Stage 2: Listen & Tap - Pineapple
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: '点击 pineapple (菠萝)',
      promptAudio: '/audio/s1/fruits/prompt-pineapple.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'lemon',
          text: 'Lemon',
          image: '/images/fruits/lemon.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'pineapple',
          text: 'Pineapple',
          image: '/images/fruits/pineapple.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'cherry',
          text: 'Cherry',
          image: '/images/fruits/cherry.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '很好! It\'s a pineapple!',
          audioUrl: '/audio/feedback/great.mp3',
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
    // Stage 3: Listen & Tap - Cherry
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击 cherry (樱桃)',
      promptAudio: '/audio/s1/fruits/prompt-cherry.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'lemon',
          text: 'Lemon',
          image: '/images/fruits/lemon.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'pineapple',
          text: 'Pineapple',
          image: '/images/fruits/pineapple.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'cherry',
          text: 'Cherry',
          image: '/images/fruits/cherry.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '棒极了! It\'s a cherry!',
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: '加油!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
      hints: {
        after: 2,
        type: 'highlight',
      },
    },
    // Stage 4: Multiple Choice - Review
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: 'Which one is yellow and sour?',
      promptAudio: '/audio/s1/fruits/question-lemon.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'lemon',
          text: 'Lemon',
          image: '/images/fruits/lemon.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'pineapple',
          text: 'Pineapple',
          image: '/images/fruits/pineapple.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'cherry',
          text: 'Cherry',
          image: '/images/fruits/cherry.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '正确! Lemon is sour!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试试!',
          audioUrl: '/audio/feedback/try-again.mp3',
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
    stickers: ['sticker-fruits-4'],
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
  's1-animals-1': s1AnimalsLesson1,
  's1-animals-2': s1AnimalsLesson2,
  's1-animals-3': s1AnimalsLesson3,
  's1-animals-4': s1AnimalsLesson4,
  's1-farm-1': s1FarmLesson1,
  's1-farm-2': s1FarmLesson2,
  's1-farm-3': s1FarmLesson3,
  's1-fruits-1': s1FruitsLesson1,
  's1-fruits-2': s1FruitsLesson2,
  's1-fruits-3': s1FruitsLesson3,
  's1-fruits-4': s1FruitsLesson4,
}

export function getLessonById(id: string): LessonConfig | null {
  console.log('[Lessons] getLessonById called with:', id)
  const lesson = LESSONS[id] || null
  console.log('[Lessons] Found lesson:', lesson ? lesson.id : 'NOT FOUND')
  console.log('[Lessons] Available lesson IDs:', Object.keys(LESSONS))
  return lesson
}

export function getAllLessons(): LessonConfig[] {
  return Object.values(LESSONS)
}

export function getLessonsByTheme(theme: string): LessonConfig[] {
  const allLessons = Object.values(LESSONS)
  console.log('[Lessons] All available lessons:', allLessons.map(l => l.id))
  console.log('[Lessons] Filtering by theme:', theme)
  
  const filtered = allLessons
    .filter(lesson => lesson.theme.toLowerCase() === theme.toLowerCase())
    .sort((a, b) => a.order - b.order)
  
  console.log('[Lessons] Filtered lessons:', filtered.map(l => ({ id: l.id, order: l.order, title: l.title })))
  return filtered
}

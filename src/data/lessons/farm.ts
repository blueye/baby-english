import { LessonConfig } from '@/types'

const s1FarmLesson1: LessonConfig = {
  id: 's1-farm-1',
  level: 'S1',
  theme: 'Farm',
  title: { en: 'Farm Animals 1', zh: '农场动物 1' },
  description: { en: 'Learn farm animals: cow, pig, sheep', zh: '学习农场动物: cow, pig, sheep' },
  targetWords: ['cow', 'pig', 'sheep'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap cow', zh: '点击 cow (奶牛)' },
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
          message: "太棒了! It's a cow!",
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
      prompt: { en: 'Tap pig', zh: '点击 pig (猪)' },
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
          message: "正确! It's a pig!",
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
      id: 'stage-3',
      type: 'listen-tap',
      prompt: { en: 'Tap sheep', zh: '点击 sheep (绵羊)' },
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
          message: "太好了! It's a sheep!",
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try other options!', zh: '试试其他选项!' },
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
      prompt: { en: 'Which is pig?', zh: '哪个是 pig?' },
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
          message: { en: 'Perfect!', zh: '完美!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Listen to the audio hint!', zh: '听听声音提示!' },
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
      type: 'drag-match',
      prompt: { en: 'Drag words to match animals', zh: '把单词拖到对应的动物' },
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
      id: 'stage-6',
      type: 'voice-repeat',
      prompt: { en: 'Repeat: Cow, Pig, Sheep', zh: '跟读: Cow, Pig, Sheep' },
      promptAudio: '/audio/s1/farm/lesson1-voice-prompt.mp3',
      targetWords: ['cow', 'pig', 'sheep'],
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
    coins: 30,
    stickers: ['sticker-farm-1'],
  },
}

const s1FarmLesson2: LessonConfig = {
  id: 's1-farm-2',
  level: 'S1',
  theme: 'Farm',
  title: { en: 'Farm Animals 2', zh: '农场动物 2' },
  description: { en: 'Learn more farm animals: horse, chicken, duck', zh: '学习更多农场动物: horse, chicken, duck' },
  targetWords: ['horse', 'chicken', 'duck'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap horse', zh: '点击 horse (马)' },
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
          message: "太棒了! It's a horse!",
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
      prompt: { en: 'Tap chicken', zh: '点击 chicken (鸡)' },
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
          message: "正确! It's a chicken!",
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
      id: 'stage-3',
      type: 'listen-tap',
      prompt: { en: 'Tap duck', zh: '点击 duck (鸭子)' },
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
          message: "太好了! It's a duck!",
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try other options!', zh: '试试其他选项!' },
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
      prompt: { en: 'Which is chicken?', zh: '哪个是 chicken?' },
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
          message: { en: 'Perfect!', zh: '完美!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Listen to the audio hint!', zh: '听听声音提示!' },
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
      prompt: { en: 'Find duck', zh: '找一找 duck' },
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
          message: { en: 'You remembered!', zh: '你记住了!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Listen carefully!', zh: '仔细听!' },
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
      type: 'drag-match',
      prompt: { en: 'Drag words to match animals', zh: '把单词拖到对应的动物' },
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
      id: 'stage-7',
      type: 'voice-repeat',
      prompt: { en: 'Repeat: Horse, Chicken, Duck', zh: '跟读: Horse, Chicken, Duck' },
      promptAudio: '/audio/s1/farm/lesson2-voice-prompt.mp3',
      targetWords: ['horse', 'chicken', 'duck'],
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
    stickers: ['sticker-farm-2'],
  },
}

const s1FarmLesson3: LessonConfig = {
  id: 's1-farm-3',
  level: 'S1',
  theme: 'Farm',
  title: { en: 'Farm Animal Sounds', zh: '农场动物叫声' },
  description: { en: 'Learn animal sounds: moo, oink, baa', zh: '学习动物叫声: moo, oink, baa' },
  targetWords: ['moo', 'oink', 'baa'],
  order: 3,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Listen! Which animal makes this sound?', zh: '听! 这是什么动物的叫声?' },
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
          message: { en: 'Correct! The cow says moo!', zh: '对了! The cow says moo!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen again!', zh: '再听一遍!' },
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
      prompt: { en: 'Listen! Which animal makes this sound?', zh: '听! 这是什么动物的叫声?' },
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
          message: { en: 'Correct! The pig says oink!', zh: '正确! The pig says oink!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen again!', zh: '再听一遍!' },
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
      prompt: { en: 'Listen! Which animal makes this sound?', zh: '听! 这是什么动物的叫声?' },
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
          message: { en: 'Great! The sheep says baa!', zh: '太好了! The sheep says baa!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Listen again!', zh: '再听一遍!' },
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
      prompt: { en: 'What does the cow say?', zh: '奶牛怎么叫?' },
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
          message: { en: 'Perfect! Moo!', zh: '完美! Moo!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Think about how cows sound!', zh: '想想奶牛的叫声!' },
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
      prompt: { en: 'What does the pig say?', zh: '猪怎么叫?' },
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
          message: { en: 'Correct! Oink oink!', zh: '对了! Oink oink!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Think about how pigs sound!', zh: '想想小猪的叫声!' },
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
      type: 'drag-match',
      prompt: { en: 'Match animals with their sounds', zh: '把动物和它们的叫声配对' },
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
          message: { en: 'Perfect match!', zh: '完美匹配!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试试!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-7',
      type: 'multiple-choice',
      prompt: "What's on the farm?",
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
          message: { en: 'Correct! A horse is on the farm!', zh: '对! A horse is on the farm!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Which animal lives on the farm?', zh: '哪个动物住在农场?' },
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
      type: 'voice-repeat',
      prompt: { en: 'Repeat: Moo, Oink, Baa', zh: '跟读动物叫声: Moo, Oink, Baa' },
      promptAudio: '/audio/s1/farm/lesson3-voice-prompt.mp3',
      targetWords: ['moo', 'oink', 'baa'],
      feedback: {
        correct: {
          message: { en: 'So interesting!', zh: '太有趣了!' },
          audioUrl: '/audio/feedback/excellent.mp3',
        },
        incorrect: {
          message: { en: 'Keep practicing!', zh: '继续练习!' },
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

export const farmLessons: LessonConfig[] = [
  s1FarmLesson1,
  s1FarmLesson2,
  s1FarmLesson3,
]

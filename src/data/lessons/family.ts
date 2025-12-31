import { LessonConfig } from '@/types'

const s1FamilyLesson1: LessonConfig = {
  id: 's1-family-1',
  level: 'S1',
  theme: 'Family',
  title: '我的家人',
  description: '学习 Mom, Dad, Brother, Sister',
  targetWords: ['mom', 'dad', 'brother', 'sister'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 Mom',
      promptAudio: '/audio/s1/family/prompt-mom.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'MOM',
          text: 'Mom',
          image: '/images/family/mom.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'DAD',
          text: 'Dad',
          image: '/images/family/dad.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'BROTHER',
          text: 'Brother',
          image: '/images/family/brother.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '妈妈!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: '点击 Dad',
      promptAudio: '/audio/s1/family/prompt-dad.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'MOM',
          text: 'Mom',
          image: '/images/family/mom.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'DAD',
          text: 'Dad',
          image: '/images/family/dad.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'SISTER',
          text: 'Sister',
          image: '/images/family/sister.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '爸爸!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-3',
      type: 'listen-tap',
      prompt: '点击 Brother',
      promptAudio: '/audio/s1/family/prompt-brother.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'BROTHER',
          text: 'Brother',
          image: '/images/family/brother.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'SISTER',
          text: 'Sister',
          image: '/images/family/sister.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'DAD',
          text: 'Dad',
          image: '/images/family/dad.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '哥哥/弟弟!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: '哪个是 Sister?',
      promptAudio: '/audio/s1/family/prompt-which-sister.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'SISTER',
          text: 'Sister',
          image: '/images/family/sister.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'BROTHER',
          text: 'Brother',
          image: '/images/family/brother.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'MOM',
          text: 'Mom',
          image: '/images/family/mom.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '姐姐/妹妹!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-5',
      type: 'drag-match',
      prompt: '拖拽单词到正确的图片',
      promptAudio: '/audio/s1/family/prompt-match.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'MOM',
          text: 'Mom',
          image: '/images/family/mom.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'DAD',
          text: 'Dad',
          image: '/images/family/dad.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'BROTHER',
          text: 'Brother',
          image: '/images/family/brother.svg',
          correct: true,
        },
        {
          id: 'opt-4',
          value: 'SISTER',
          text: 'Sister',
          image: '/images/family/sister.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '匹配成功!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-6',
      type: 'voice-repeat',
      prompt: '跟我读: Mom',
      promptAudio: '/audio/s1/family/prompt-say-mom.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'mom',
          text: 'Mom',
          image: '/images/family/mom.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '发音真棒!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '继续加油!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-7',
      type: 'voice-repeat',
      prompt: '跟我读: Dad',
      promptAudio: '/audio/s1/family/prompt-say-dad.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'dad',
          text: 'Dad',
          image: '/images/family/dad.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '发音真棒!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '继续加油!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
  ],
  reward: {
    stars: 3,
    coins: 50,
    stickers: ['family-heart'],
  },
}

const s1FamilyLesson2: LessonConfig = {
  id: 's1-family-2',
  level: 'S1',
  theme: 'Family',
  title: '爷爷奶奶',
  description: '学习 Grandpa, Grandma',
  targetWords: ['grandpa', 'grandma'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 Grandpa',
      promptAudio: '/audio/s1/family/prompt-grandpa.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'GRANDPA',
          text: 'Grandpa',
          image: '/images/family/grandpa.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'GRANDMA',
          text: 'Grandma',
          image: '/images/family/grandma.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'DAD',
          text: 'Dad',
          image: '/images/family/dad.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '爷爷/外公!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: '点击 Grandma',
      promptAudio: '/audio/s1/family/prompt-grandma.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'GRANDPA',
          text: 'Grandpa',
          image: '/images/family/grandpa.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'GRANDMA',
          text: 'Grandma',
          image: '/images/family/grandma.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'MOM',
          text: 'Mom',
          image: '/images/family/mom.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '奶奶/外婆!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-3',
      type: 'multiple-choice',
      prompt: '哪个是 Grandpa?',
      promptAudio: '/audio/s1/family/prompt-which-grandpa.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'GRANDPA',
          text: 'Grandpa',
          image: '/images/family/grandpa.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'GRANDMA',
          text: 'Grandma',
          image: '/images/family/grandma.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'DAD',
          text: 'Dad',
          image: '/images/family/dad.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '爷爷/外公!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-4',
      type: 'multiple-choice',
      prompt: '哪个是 Grandma?',
      promptAudio: '/audio/s1/family/prompt-which-grandma.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'GRANDMA',
          text: 'Grandma',
          image: '/images/family/grandma.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'GRANDPA',
          text: 'Grandpa',
          image: '/images/family/grandpa.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'MOM',
          text: 'Mom',
          image: '/images/family/mom.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: '奶奶/外婆!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-5',
      type: 'drag-match',
      prompt: '拖拽单词到正确的图片',
      promptAudio: '/audio/s1/family/prompt-match-2.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'GRANDPA',
          text: 'Grandpa',
          image: '/images/family/grandpa.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'GRANDMA',
          text: 'Grandma',
          image: '/images/family/grandma.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '匹配成功!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-6',
      type: 'voice-repeat',
      prompt: '跟我读: Grandpa',
      promptAudio: '/audio/s1/family/prompt-say-grandpa.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'grandpa',
          text: 'Grandpa',
          image: '/images/family/grandpa.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '发音真棒!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '继续加油!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-7',
      type: 'voice-repeat',
      prompt: '跟我读: Grandma',
      promptAudio: '/audio/s1/family/prompt-say-grandma.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'grandma',
          text: 'Grandma',
          image: '/images/family/grandma.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: '发音真棒!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '继续加油!',
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
  ],
  reward: {
    stars: 3,
    coins: 50,
    stickers: ['family-tree'],
  },
}

export const familyLessons: LessonConfig[] = [s1FamilyLesson1, s1FamilyLesson2]

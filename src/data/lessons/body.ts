import { LessonConfig } from '@/types'

const s1BodyLesson1: LessonConfig = {
  id: 's1-body-1',
  level: 'S1',
  theme: 'Body',
  title: { en: 'My Body', zh: '我的身体' },
  description: { en: 'Learn Head, Hand, Foot', zh: '学习 Head, Hand, Foot' },
  targetWords: ['head', 'hand', 'foot'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap Head', zh: '点击 Head' },
      promptAudio: '/audio/s1/body/prompt-head.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'HEAD',
          text: 'Head',
          image: '/images/body/head.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'HAND',
          text: 'Hand',
          image: '/images/body/hand.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'FOOT',
          text: 'Foot',
          image: '/images/body/foot.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Head!', zh: '头!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: { en: 'Tap Hand', zh: '点击 Hand' },
      promptAudio: '/audio/s1/body/prompt-hand.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'HEAD',
          text: 'Head',
          image: '/images/body/head.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'HAND',
          text: 'Hand',
          image: '/images/body/hand.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'FOOT',
          text: 'Foot',
          image: '/images/body/foot.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Hand!', zh: '手!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-3',
      type: 'multiple-choice',
      prompt: { en: 'Which is Foot?', zh: '哪个是 Foot?' },
      promptAudio: '/audio/s1/body/prompt-which-foot.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'FOOT',
          text: 'Foot',
          image: '/images/body/foot.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'HAND',
          text: 'Hand',
          image: '/images/body/hand.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Foot!', zh: '脚!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-4',
      type: 'drag-match',
      prompt: { en: 'Drag words to the correct pictures', zh: '拖拽单词到正确的图片' },
      promptAudio: '/audio/s1/body/prompt-match.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'HEAD',
          text: 'Head',
          image: '/images/body/head.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'HAND',
          text: 'Hand',
          image: '/images/body/hand.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'FOOT',
          text: 'Foot',
          image: '/images/body/foot.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Matched!', zh: '匹配成功!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-5',
      type: 'voice-repeat',
      prompt: { en: 'Say: Head', zh: '跟我读: Head' },
      promptAudio: '/audio/s1/body/prompt-say-head.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'head',
          text: 'Head',
          image: '/images/body/head.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Great pronunciation!', zh: '发音很标准!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
  ],
  reward: {
    stars: 3,
    coins: 10,
    stickers: ['sticker-head'],
  },
}

const s1BodyLesson2: LessonConfig = {
  id: 's1-body-2',
  level: 'S1',
  theme: 'Body',
  title: { en: 'My Face', zh: '我的五官' },
  description: { en: 'Learn Eye, Ear, Mouth', zh: '学习 Eye, Ear, Mouth' },
  targetWords: ['eye', 'ear', 'mouth'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap Eye', zh: '点击 Eye' },
      promptAudio: '/audio/s1/body/prompt-eye.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'EYE',
          text: 'Eye',
          image: '/images/body/eye.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'EAR',
          text: 'Ear',
          image: '/images/body/ear.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'MOUTH',
          text: 'Mouth',
          image: '/images/body/mouth.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Eye!', zh: '眼睛!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: { en: 'Tap Ear', zh: '点击 Ear' },
      promptAudio: '/audio/s1/body/prompt-ear.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'EYE',
          text: 'Eye',
          image: '/images/body/eye.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'EAR',
          text: 'Ear',
          image: '/images/body/ear.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'MOUTH',
          text: 'Mouth',
          image: '/images/body/mouth.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Ear!', zh: '耳朵!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-3',
      type: 'multiple-choice',
      prompt: { en: 'Which is Mouth?', zh: '哪个是 Mouth?' },
      promptAudio: '/audio/s1/body/prompt-which-mouth.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'MOUTH',
          text: 'Mouth',
          image: '/images/body/mouth.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'EYE',
          text: 'Eye',
          image: '/images/body/eye.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Mouth!', zh: '嘴巴!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-4',
      type: 'drag-match',
      prompt: { en: 'Drag words to the correct pictures', zh: '拖拽单词到正确的图片' },
      promptAudio: '/audio/s1/body/prompt-match.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'EYE',
          text: 'Eye',
          image: '/images/body/eye.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'EAR',
          text: 'Ear',
          image: '/images/body/ear.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'MOUTH',
          text: 'Mouth',
          image: '/images/body/mouth.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Matched!', zh: '匹配成功!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-5',
      type: 'voice-repeat',
      prompt: { en: 'Say: Mouth', zh: '跟我读: Mouth' },
      promptAudio: '/audio/s1/body/prompt-say-mouth.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'mouth',
          text: 'Mouth',
          image: '/images/body/mouth.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Great pronunciation!', zh: '发音很标准!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
  ],
  reward: {
    stars: 3,
    coins: 10,
    stickers: ['sticker-mouth'],
  },
}

const s1BodyLesson3: LessonConfig = {
  id: 's1-body-3',
  level: 'S1',
  theme: 'Body',
  title: { en: 'Limbs', zh: '四肢' },
  description: { en: 'Learn Arm, Shoulder, Leg', zh: '学习 Arm, Shoulder, Leg' },
  targetWords: ['arm', 'shoulder', 'leg'],
  order: 3,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap Arm', zh: '点击 Arm' },
      promptAudio: '/audio/s1/body/prompt-arm.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'ARM',
          text: 'Arm',
          image: '/images/body/arm.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'SHOULDER',
          text: 'Shoulder',
          image: '/images/body/shoulder.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'LEG',
          text: 'Leg',
          image: '/images/body/leg.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Arm!', zh: '手臂!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-2',
      type: 'listen-tap',
      prompt: { en: 'Tap Shoulder', zh: '点击 Shoulder' },
      promptAudio: '/audio/s1/body/prompt-shoulder.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'ARM',
          text: 'Arm',
          image: '/images/body/arm.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'SHOULDER',
          text: 'Shoulder',
          image: '/images/body/shoulder.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'LEG',
          text: 'Leg',
          image: '/images/body/leg.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Shoulder!', zh: '肩膀!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-3',
      type: 'multiple-choice',
      prompt: { en: 'Which is Leg?', zh: '哪个是 Leg?' },
      promptAudio: '/audio/s1/body/prompt-which-leg.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'LEG',
          text: 'Leg',
          image: '/images/body/leg.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'ARM',
          text: 'Arm',
          image: '/images/body/arm.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Leg!', zh: '腿!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-4',
      type: 'drag-match',
      prompt: { en: 'Drag words to the correct pictures', zh: '拖拽单词到正确的图片' },
      promptAudio: '/audio/s1/body/prompt-match.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'ARM',
          text: 'Arm',
          image: '/images/body/arm.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'SHOULDER',
          text: 'Shoulder',
          image: '/images/body/shoulder.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'LEG',
          text: 'Leg',
          image: '/images/body/leg.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Matched!', zh: '匹配成功!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
    {
      id: 'stage-5',
      type: 'voice-repeat',
      prompt: { en: 'Say: Leg', zh: '跟我读: Leg' },
      promptAudio: '/audio/s1/body/prompt-say-leg.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'leg',
          text: 'Leg',
          image: '/images/body/leg.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Great pronunciation!', zh: '发音很标准!' },
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: { en: 'Try again!', zh: '再试一次!' },
          audioUrl: '/audio/feedback/try-again.mp3',
        },
      },
    },
  ],
  reward: {
    stars: 3,
    coins: 10,
    stickers: ['sticker-leg'],
  },
}

export const bodyLessons = [s1BodyLesson1, s1BodyLesson2, s1BodyLesson3]

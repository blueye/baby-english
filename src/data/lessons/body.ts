import { LessonConfig } from '@/types'

// Lesson 1: Head Area - Head, Eye, Ear
const s1BodyLesson1: LessonConfig = {
  id: 's1-body-1',
  level: 'S1',
  theme: 'Body',
  title: { en: 'My Head', zh: '我的头部' },
  description: { en: 'Learn Head, Eye, Ear', zh: '学习 Head, Eye, Ear' },
  targetWords: ['head', 'eye', 'ear'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Which body part is Head?', zh: '哪个身体部位是 Head？' },
      promptAudio: '/audio/s1/body/whats-this-head.mp3',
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
          value: 'EYE',
          text: 'Eye',
          image: '/images/body/eye.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'EAR',
          text: 'Ear',
          image: '/images/body/ear.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Head! 头!', zh: '头!' },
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
      prompt: { en: 'Which body part is Eye?', zh: '哪个身体部位是 Eye？' },
      promptAudio: '/audio/s1/body/whats-this-eye.mp3',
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
          value: 'EYE',
          text: 'Eye',
          image: '/images/body/eye.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'EAR',
          text: 'Ear',
          image: '/images/body/ear.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Eye! 眼睛!', zh: '眼睛!' },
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
      prompt: { en: 'Which body part is Ear?', zh: '哪个身体部位是 Ear？' },
      promptAudio: '/audio/s1/body/whats-this-ear.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'EAR',
          text: 'Ear',
          image: '/images/body/ear.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'HEAD',
          text: 'Head',
          image: '/images/body/head.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'EYE',
          text: 'Eye',
          image: '/images/body/eye.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Ear! 耳朵!', zh: '耳朵!' },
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
          value: 'EYE',
          text: 'Eye',
          image: '/images/body/eye.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'EAR',
          text: 'Ear',
          image: '/images/body/ear.svg',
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

// Lesson 2: Face Area - Nose, Mouth, Neck
const s1BodyLesson2: LessonConfig = {
  id: 's1-body-2',
  level: 'S1',
  theme: 'Body',
  title: { en: 'My Face', zh: '我的脸部' },
  description: { en: 'Learn Nose, Mouth, Neck', zh: '学习 Nose, Mouth, Neck' },
  targetWords: ['nose', 'mouth', 'neck'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Which body part is Nose?', zh: '哪个身体部位是 Nose？' },
      promptAudio: '/audio/s1/body/whats-this-nose.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'NOSE',
          text: 'Nose',
          image: '/images/body/nose.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'MOUTH',
          text: 'Mouth',
          image: '/images/body/mouth.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'NECK',
          text: 'Neck',
          image: '/images/body/neck.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Nose! 鼻子!', zh: '鼻子!' },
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
      prompt: { en: 'Which body part is Mouth?', zh: '哪个身体部位是 Mouth？' },
      promptAudio: '/audio/s1/body/whats-this-mouth.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'NOSE',
          text: 'Nose',
          image: '/images/body/nose.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'MOUTH',
          text: 'Mouth',
          image: '/images/body/mouth.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'NECK',
          text: 'Neck',
          image: '/images/body/neck.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Mouth! 嘴巴!', zh: '嘴巴!' },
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
      prompt: { en: 'Which body part is Neck?', zh: '哪个身体部位是 Neck？' },
      promptAudio: '/audio/s1/body/whats-this-neck.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'NECK',
          text: 'Neck',
          image: '/images/body/neck.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'NOSE',
          text: 'Nose',
          image: '/images/body/nose.svg',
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
          message: { en: 'Neck! 脖子!', zh: '脖子!' },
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
          value: 'NOSE',
          text: 'Nose',
          image: '/images/body/nose.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'MOUTH',
          text: 'Mouth',
          image: '/images/body/mouth.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'NECK',
          text: 'Neck',
          image: '/images/body/neck.svg',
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
      prompt: { en: 'Say: Nose', zh: '跟我读: Nose' },
      promptAudio: '/audio/s1/body/prompt-say-nose.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'nose',
          text: 'Nose',
          image: '/images/body/nose.svg',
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
    stickers: ['sticker-nose'],
  },
}

// Lesson 3: Upper Body - Shoulder, Arm, Hand
const s1BodyLesson3: LessonConfig = {
  id: 's1-body-3',
  level: 'S1',
  theme: 'Body',
  title: { en: 'My Arms', zh: '我的手臂' },
  description: { en: 'Learn Shoulder, Arm, Hand', zh: '学习 Shoulder, Arm, Hand' },
  targetWords: ['shoulder', 'arm', 'hand'],
  order: 3,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Which body part is Shoulder?', zh: '哪个身体部位是 Shoulder？' },
      promptAudio: '/audio/s1/body/whats-this-shoulder.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'SHOULDER',
          text: 'Shoulder',
          image: '/images/body/shoulder.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'ARM',
          text: 'Arm',
          image: '/images/body/arm.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'HAND',
          text: 'Hand',
          image: '/images/body/hand.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Shoulder! 肩膀!', zh: '肩膀!' },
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
      prompt: { en: 'Which body part is Arm?', zh: '哪个身体部位是 Arm？' },
      promptAudio: '/audio/s1/body/whats-this-arm.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'SHOULDER',
          text: 'Shoulder',
          image: '/images/body/shoulder.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'ARM',
          text: 'Arm',
          image: '/images/body/arm.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'HAND',
          text: 'Hand',
          image: '/images/body/hand.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Arm! 手臂!', zh: '手臂!' },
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
      prompt: { en: 'Which body part is Hand?', zh: '哪个身体部位是 Hand？' },
      promptAudio: '/audio/s1/body/whats-this-hand.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'HAND',
          text: 'Hand',
          image: '/images/body/hand.svg',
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
          value: 'ARM',
          text: 'Arm',
          image: '/images/body/arm.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Hand! 手!', zh: '手!' },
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
          value: 'SHOULDER',
          text: 'Shoulder',
          image: '/images/body/shoulder.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'ARM',
          text: 'Arm',
          image: '/images/body/arm.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'HAND',
          text: 'Hand',
          image: '/images/body/hand.svg',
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
      prompt: { en: 'Say: Hand', zh: '跟我读: Hand' },
      promptAudio: '/audio/s1/body/prompt-say-hand.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'hand',
          text: 'Hand',
          image: '/images/body/hand.svg',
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
    stickers: ['sticker-hand'],
  },
}

// Lesson 4: Lower Body - Knee, Foot, Toe
const s1BodyLesson4: LessonConfig = {
  id: 's1-body-4',
  level: 'S1',
  theme: 'Body',
  title: { en: 'My Legs', zh: '我的腿部' },
  description: { en: 'Learn Knee, Foot, Toe', zh: '学习 Knee, Foot, Toe' },
  targetWords: ['knee', 'foot', 'toe'],
  order: 4,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Which body part is Knee?', zh: '哪个身体部位是 Knee？' },
      promptAudio: '/audio/s1/body/whats-this-knee.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'KNEE',
          text: 'Knee',
          image: '/images/body/knee.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'FOOT',
          text: 'Foot',
          image: '/images/body/foot.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'TOE',
          text: 'Toe',
          image: '/images/body/toe.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Knee! 膝盖!', zh: '膝盖!' },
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
      prompt: { en: 'Which body part is Foot?', zh: '哪个身体部位是 Foot？' },
      promptAudio: '/audio/s1/body/whats-this-foot.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'KNEE',
          text: 'Knee',
          image: '/images/body/knee.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'FOOT',
          text: 'Foot',
          image: '/images/body/foot.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'TOE',
          text: 'Toe',
          image: '/images/body/toe.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Foot! 脚!', zh: '脚!' },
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
      prompt: { en: 'Which body part is Toe?', zh: '哪个身体部位是 Toe？' },
      promptAudio: '/audio/s1/body/whats-this-toe.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'TOE',
          text: 'Toe',
          image: '/images/body/toe.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'KNEE',
          text: 'Knee',
          image: '/images/body/knee.svg',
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
          message: { en: 'Toe! 脚趾!', zh: '脚趾!' },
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
          value: 'KNEE',
          text: 'Knee',
          image: '/images/body/knee.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'FOOT',
          text: 'Foot',
          image: '/images/body/foot.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'TOE',
          text: 'Toe',
          image: '/images/body/toe.svg',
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
      prompt: { en: 'Say: Foot', zh: '跟我读: Foot' },
      promptAudio: '/audio/s1/body/prompt-say-foot.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'foot',
          text: 'Foot',
          image: '/images/body/foot.svg',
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
    stickers: ['sticker-foot'],
  },
}

export const bodyLessons = [s1BodyLesson1, s1BodyLesson2, s1BodyLesson3, s1BodyLesson4]

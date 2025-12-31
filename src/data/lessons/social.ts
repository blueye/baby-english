import { LessonConfig } from '@/types'

const s1SocialLesson1: LessonConfig = {
  id: 's1-social-1',
  level: 'S1',
  theme: 'Social',
  title: { en: 'Hello and Goodbye', zh: '你好与再见' },
  description: { en: 'Learn greetings Hello and Goodbye', zh: '学习打招呼 Hello 和 Goodbye' },
  targetWords: ['hello', 'goodbye'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap Hello', zh: '点击 Hello' },
      promptAudio: '/audio/s1/social/prompt-hello.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'HELLO',
          text: 'Hello',
          image: '/images/social/hello.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'GOODBYE',
          text: 'Goodbye',
          image: '/images/social/goodbye.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Hello!', zh: '你好!' },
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
      prompt: { en: 'Tap Goodbye', zh: '点击 Goodbye' },
      promptAudio: '/audio/s1/social/prompt-goodbye.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'HELLO',
          text: 'Hello',
          image: '/images/social/hello.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'GOODBYE',
          text: 'Goodbye',
          image: '/images/social/goodbye.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Goodbye!', zh: '再见!' },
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
      prompt: { en: 'Which is Hello?', zh: '哪个是 Hello?' },
      promptAudio: '/audio/s1/social/prompt-which-hello.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'HELLO',
          text: 'Hello',
          image: '/images/social/hello.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'GOODBYE',
          text: 'Goodbye',
          image: '/images/social/goodbye.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent!', zh: '太棒了!' },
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
      promptAudio: '/audio/s1/social/prompt-match.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'HELLO',
          text: 'Hello',
          image: '/images/social/hello.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'GOODBYE',
          text: 'Goodbye',
          image: '/images/social/goodbye.svg',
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
      prompt: { en: 'Say: Hello', zh: '跟我读: Hello' },
      promptAudio: '/audio/s1/social/prompt-say-hello.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'hello',
          text: 'Hello',
          image: '/images/social/hello.svg',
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
    stickers: ['sticker-hello'],
  },
}

const s1SocialLesson2: LessonConfig = {
  id: 's1-social-2',
  level: 'S1',
  theme: 'Social',
  title: { en: 'Polite Words', zh: '礼貌用语' },
  description: { en: 'Learn Please and Thank you', zh: '学习 Please 和 Thank you' },
  targetWords: ['please', 'thank you'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap Please', zh: '点击 Please' },
      promptAudio: '/audio/s1/social/prompt-please.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'PLEASE',
          text: 'Please',
          image: '/images/social/please.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'THANK YOU',
          text: 'Thank you',
          image: '/images/social/thank-you.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Please!', zh: '请!' },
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
      prompt: { en: 'Tap Thank you', zh: '点击 Thank you' },
      promptAudio: '/audio/s1/social/prompt-thank-you.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'PLEASE',
          text: 'Please',
          image: '/images/social/please.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'THANK YOU',
          text: 'Thank you',
          image: '/images/social/thank-you.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Thank you!', zh: '谢谢!' },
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
      prompt: { en: 'Which is Thank you?', zh: '哪个是 Thank you?' },
      promptAudio: '/audio/s1/social/prompt-which-thank-you.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'PLEASE',
          text: 'Please',
          image: '/images/social/please.svg',
          correct: false,
        },
        {
          id: 'opt-2',
          value: 'THANK YOU',
          text: 'Thank you',
          image: '/images/social/thank-you.svg',
          correct: true,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent!', zh: '太棒了!' },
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
      promptAudio: '/audio/s1/social/prompt-match.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'PLEASE',
          text: 'Please',
          image: '/images/social/please.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'THANK YOU',
          text: 'Thank you',
          image: '/images/social/thank-you.svg',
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
      prompt: { en: 'Say: Thank you', zh: '跟我读: Thank you' },
      promptAudio: '/audio/s1/social/prompt-say-thank-you.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'thank you',
          text: 'Thank you',
          image: '/images/social/thank-you.svg',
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
    stickers: ['sticker-thank-you'],
  },
}

const s1SocialLesson3: LessonConfig = {
  id: 's1-social-3',
  level: 'S1',
  theme: 'Social',
  title: { en: 'Saying Sorry', zh: '表达歉意' },
  description: { en: 'Learn Sorry', zh: '学习 Sorry' },
  targetWords: ['sorry'],
  order: 3,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: { en: 'Tap Sorry', zh: '点击 Sorry' },
      promptAudio: '/audio/s1/social/prompt-sorry.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'SORRY',
          text: 'Sorry',
          image: '/images/social/sorry.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'HELLO',
          text: 'Hello',
          image: '/images/social/hello.svg',
          correct: false,
        },
        {
          id: 'opt-3',
          value: 'THANK YOU',
          text: 'Thank you',
          image: '/images/social/thank-you.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Sorry!', zh: '对不起!' },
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
      type: 'multiple-choice',
      prompt: { en: 'Which is Sorry?', zh: '哪个是 Sorry?' },
      promptAudio: '/audio/s1/social/prompt-which-sorry.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'SORRY',
          text: 'Sorry',
          image: '/images/social/sorry.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'PLEASE',
          text: 'Please',
          image: '/images/social/please.svg',
          correct: false,
        },
      ],
      feedback: {
        correct: {
          message: { en: 'Excellent!', zh: '太棒了!' },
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
      type: 'drag-match',
      prompt: { en: 'Drag words to the correct pictures', zh: '拖拽单词到正确的图片' },
      promptAudio: '/audio/s1/social/prompt-match.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'SORRY',
          text: 'Sorry',
          image: '/images/social/sorry.svg',
          correct: true,
        },
        {
          id: 'opt-2',
          value: 'HELLO',
          text: 'Hello',
          image: '/images/social/hello.svg',
          correct: true,
        },
        {
          id: 'opt-3',
          value: 'THANK YOU',
          text: 'Thank you',
          image: '/images/social/thank-you.svg',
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
      id: 'stage-4',
      type: 'voice-repeat',
      prompt: { en: 'Say: Sorry', zh: '跟我读: Sorry' },
      promptAudio: '/audio/s1/social/prompt-say-sorry.mp3',
      options: [
        {
          id: 'opt-1',
          value: 'sorry',
          text: 'Sorry',
          image: '/images/social/sorry.svg',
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
    stickers: ['sticker-sorry'],
  },
}

export const socialLessons = [s1SocialLesson1, s1SocialLesson2, s1SocialLesson3]

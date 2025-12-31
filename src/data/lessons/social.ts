import { LessonConfig } from '@/types'

const s1SocialLesson1: LessonConfig = {
  id: 's1-social-1',
  level: 'S1',
  theme: 'Social',
  title: '你好与再见',
  description: '学习打招呼 Hello 和 Goodbye',
  targetWords: ['hello', 'goodbye'],
  order: 1,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 Hello',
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
          message: '你好!',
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
      prompt: '点击 Goodbye',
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
          message: '再见!',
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
      prompt: '哪个是 Hello?',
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
          message: '太棒了!',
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
      type: 'drag-match',
      prompt: '拖拽单词到正确的图片',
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
      id: 'stage-5',
      type: 'voice-repeat',
      prompt: '跟我读: Hello',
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
          message: '发音很标准!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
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
  title: '礼貌用语',
  description: '学习 Please 和 Thank you',
  targetWords: ['please', 'thank you'],
  order: 2,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 Please',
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
          message: '请!',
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
      prompt: '点击 Thank you',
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
          message: '谢谢!',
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
      prompt: '哪个是 Thank you?',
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
          message: '太棒了!',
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
      type: 'drag-match',
      prompt: '拖拽单词到正确的图片',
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
      id: 'stage-5',
      type: 'voice-repeat',
      prompt: '跟我读: Thank you',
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
          message: '发音很标准!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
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
  title: '表达歉意',
  description: '学习 Sorry',
  targetWords: ['sorry'],
  order: 3,
  stages: [
    {
      id: 'stage-1',
      type: 'listen-tap',
      prompt: '点击 Sorry',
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
          message: '对不起!',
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
      type: 'multiple-choice',
      prompt: '哪个是 Sorry?',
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
          message: '太棒了!',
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
      type: 'drag-match',
      prompt: '拖拽单词到正确的图片',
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
      id: 'stage-4',
      type: 'voice-repeat',
      prompt: '跟我读: Sorry',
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
          message: '发音很标准!',
          audioUrl: '/audio/feedback/correct.mp3',
        },
        incorrect: {
          message: '再试一次!',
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

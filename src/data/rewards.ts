import { BadgeConfig, StickerConfig } from '@/types'

// ===== Badge Configurations =====

export const BADGES: Record<string, BadgeConfig> = {
  // Star-based badges
  'badge-first-star': {
    id: 'badge-first-star',
    name: '初出茅庐',
    description: '获得第一颗星星',
    icon: '⭐',
    condition: {
      type: 'stars',
      value: 1,
    },
  },
  'badge-10-stars': {
    id: 'badge-10-stars',
    name: '小有成就',
    description: '获得10颗星星',
    icon: '🌟',
    condition: {
      type: 'stars',
      value: 10,
    },
  },
  'badge-25-stars': {
    id: 'badge-25-stars',
    name: '璀璨之星',
    description: '获得25颗星星',
    icon: '✨',
    condition: {
      type: 'stars',
      value: 25,
    },
  },
  'badge-50-stars': {
    id: 'badge-50-stars',
    name: '星光闪耀',
    description: '获得50颗星星',
    icon: '💫',
    condition: {
      type: 'stars',
      value: 50,
    },
  },

  // Consecutive days badges
  'badge-3-days': {
    id: 'badge-3-days',
    name: '坚持不懈',
    description: '连续学习3天',
    icon: '🔥',
    condition: {
      type: 'consecutive',
      value: 3,
    },
  },
  'badge-7-days': {
    id: 'badge-7-days',
    name: '一周达人',
    description: '连续学习7天',
    icon: '🏆',
    condition: {
      type: 'consecutive',
      value: 7,
    },
  },
  'badge-30-days': {
    id: 'badge-30-days',
    name: '月度冠军',
    description: '连续学习30天',
    icon: '👑',
    condition: {
      type: 'consecutive',
      value: 30,
    },
  },

  // Theme completion badges
  'badge-numbers-complete': {
    id: 'badge-numbers-complete',
    name: '数字大师',
    description: '完成所有数字课程',
    icon: '🔢',
    condition: {
      type: 'theme',
      value: 7,
      theme: 'Numbers',
    },
  },
  'badge-colors-complete': {
    id: 'badge-colors-complete',
    name: '色彩专家',
    description: '完成所有颜色课程',
    icon: '🎨',
    condition: {
      type: 'theme',
      value: 7,
      theme: 'Colors',
    },
  },
  'badge-animals-complete': {
    id: 'badge-animals-complete',
    name: '动物朋友',
    description: '完成所有动物课程',
    icon: '🐾',
    condition: {
      type: 'theme',
      value: 7,
      theme: 'Animals',
    },
  },
  'badge-social-complete': {
    id: 'badge-social-complete',
    name: '社交达人',
    description: '完成所有社交课程',
    icon: '👋',
    condition: {
      type: 'theme',
      value: 7,
      theme: 'Social',
    },
  },
  'badge-body-complete': {
    id: 'badge-body-complete',
    name: '身体小百科',
    description: '完成所有身体课程',
    icon: '💪',
    condition: {
      type: 'theme',
      value: 7,
      theme: 'Body',
    },
  },
  'badge-letters-complete': {
    id: 'badge-letters-complete',
    name: '字母小达人',
    description: '完成所有字母课程',
    icon: '🔤',
    condition: {
      type: 'theme',
      value: 8,
      theme: 'Letters',
    },
  },

  // Lesson count badges
  'badge-5-lessons': {
    id: 'badge-5-lessons',
    name: '学习新手',
    description: '完成5节课程',
    icon: '📚',
    condition: {
      type: 'lessons',
      value: 5,
    },
  },
  'badge-15-lessons': {
    id: 'badge-15-lessons',
    name: '勤奋学生',
    description: '完成15节课程',
    icon: '📖',
    condition: {
      type: 'lessons',
      value: 15,
    },
  },
  'badge-30-lessons': {
    id: 'badge-30-lessons',
    name: '学霸来了',
    description: '完成30节课程',
    icon: '🎓',
    condition: {
      type: 'lessons',
      value: 30,
    },
  },
}

// ===== Sticker Configurations =====

export const STICKERS: Record<string, StickerConfig> = {
  // Numbers theme stickers
  'sticker-number-1': {
    id: 'sticker-number-1',
    name: '听数字',
    image: '/images/stickers/numbers-1.svg',
    theme: 'Numbers',
    rarity: 'common',
  },
  'sticker-number-2': {
    id: 'sticker-number-2',
    name: '数一数',
    image: '/images/stickers/numbers-2.svg',
    theme: 'Numbers',
    rarity: 'common',
  },
  'sticker-number-3': {
    id: 'sticker-number-3',
    name: '数字配对',
    image: '/images/stickers/numbers-3.svg',
    theme: 'Numbers',
    rarity: 'common',
  },
  'sticker-number-complete': {
    id: 'sticker-number-complete',
    name: '数字大师',
    image: '/images/stickers/numbers-complete.svg',
    theme: 'Numbers',
    rarity: 'epic',
  },

  // Colors theme stickers
  'sticker-colors-1': {
    id: 'sticker-colors-1',
    name: '听颜色',
    image: '/images/stickers/colors-1.svg',
    theme: 'Colors',
    rarity: 'common',
  },
  'sticker-colors-2': {
    id: 'sticker-colors-2',
    name: '涂颜色',
    image: '/images/stickers/colors-2.svg',
    theme: 'Colors',
    rarity: 'common',
  },
  'sticker-colors-complete': {
    id: 'sticker-colors-complete',
    name: '色彩大师',
    image: '/images/stickers/colors-complete.svg',
    theme: 'Colors',
    rarity: 'rare',
  },

  // Animals theme stickers (placeholder)
  'sticker-animals-1': {
    id: 'sticker-animals-1',
    name: '可爱动物',
    image: '/images/stickers/animals-1.svg',
    theme: 'Animals',
    rarity: 'common',
  },
  'sticker-animals-complete': {
    id: 'sticker-animals-complete',
    name: '动物大师',
    image: '/images/stickers/animals-complete.svg',
    theme: 'Animals',
    rarity: 'rare',
  },

  // Social theme stickers
  'sticker-hello': {
    id: 'sticker-hello',
    name: '你好',
    image: '/images/stickers/hello.svg',
    theme: 'Social',
    rarity: 'common',
  },
  'sticker-thank-you': {
    id: 'sticker-thank-you',
    name: '谢谢',
    image: '/images/stickers/thank-you.svg',
    theme: 'Social',
    rarity: 'common',
  },
  'sticker-sorry': {
    id: 'sticker-sorry',
    name: '对不起',
    image: '/images/stickers/sorry.svg',
    theme: 'Social',
    rarity: 'common',
  },

  // Body theme stickers
  'sticker-head': {
    id: 'sticker-head',
    name: '头',
    image: '/images/stickers/head.svg',
    theme: 'Body',
    rarity: 'common',
  },
  'sticker-mouth': {
    id: 'sticker-mouth',
    name: '嘴巴',
    image: '/images/stickers/mouth.svg',
    theme: 'Body',
    rarity: 'common',
  },
  'sticker-leg': {
    id: 'sticker-leg',
    name: '腿',
    image: '/images/stickers/leg.svg',
    theme: 'Body',
    rarity: 'common',
  },

  // Letters theme stickers
  'sticker-letters-abc': {
    id: 'sticker-letters-abc',
    name: 'A B C',
    image: '/images/stickers/letters-abc.svg',
    theme: 'Letters',
    rarity: 'common',
  },
  'sticker-letters-fgh': {
    id: 'sticker-letters-fgh',
    name: 'F G H',
    image: '/images/stickers/letters-fgh.svg',
    theme: 'Letters',
    rarity: 'common',
  },
  'sticker-letters-klm': {
    id: 'sticker-letters-klm',
    name: 'K L M',
    image: '/images/stickers/letters-klm.svg',
    theme: 'Letters',
    rarity: 'common',
  },
  'sticker-letters-pqr': {
    id: 'sticker-letters-pqr',
    name: 'P Q R',
    image: '/images/stickers/letters-pqr.svg',
    theme: 'Letters',
    rarity: 'common',
  },
  'sticker-letters-xyz': {
    id: 'sticker-letters-xyz',
    name: 'X Y Z',
    image: '/images/stickers/letters-xyz.svg',
    theme: 'Letters',
    rarity: 'rare',
  },
  'sticker-letters-complete': {
    id: 'sticker-letters-complete',
    name: '字母全通关',
    image: '/images/stickers/letters-complete.svg',
    theme: 'Letters',
    rarity: 'epic',
  },

  // Pet theme stickers
  'sticker-pet-dog': {
    id: 'sticker-pet-dog',
    name: '我的小狗',
    image: '/images/pet/dog.svg',
    theme: 'Pet',
    rarity: 'common',
  },

  // Habit theme stickers
  'sticker-habit-toilet': {
    id: 'sticker-habit-toilet',
    name: '自己上厕所',
    image: '/images/habit/toilet.jpg',
    theme: 'Habit',
    rarity: 'common',
  },

  // Seasons theme stickers
  'sticker-seasons-snow': {
    id: 'sticker-seasons-snow',
    name: '一起玩雪',
    image: '/images/seasons/snow.jpg',
    theme: 'Seasons',
    rarity: 'common',
  },
  'sticker-seasons-sun': {
    id: 'sticker-seasons-sun',
    name: '夏天的太阳',
    image: '/images/seasons/song-sun.svg',
    theme: 'Seasons',
    rarity: 'common',
  },
  'sticker-seasons-leaves': {
    id: 'sticker-seasons-leaves',
    name: '秋天的红叶',
    image: '/images/seasons/leaves.jpg',
    theme: 'Seasons',
    rarity: 'common',
  },

  // Family theme stickers
  'sticker-family-love': {
    id: 'sticker-family-love',
    name: '我爱我的家',
    image: '/images/family/family.svg',
    theme: 'Family',
    rarity: 'common',
  },
  'sticker-family-hello': {
    id: 'sticker-family-hello',
    name: '打招呼的表姐',
    image: '/images/family/cousin.svg',
    theme: 'Family',
    rarity: 'common',
  },

  // Marriage theme stickers
  'sticker-marriage-ring': {
    id: 'sticker-marriage-ring',
    name: '小戒指',
    image: '/images/marriage/ring.jpg',
    theme: 'Marriage',
    rarity: 'common',
  },

  // House theme stickers
  'sticker-house-cat': {
    id: 'sticker-house-cat',
    name: '找到小猫啦',
    image: '/images/pet/cat.svg',
    theme: 'House',
    rarity: 'common',
  },

  // Market theme stickers
  'sticker-market-bag': {
    id: 'sticker-market-bag',
    name: '大袋子',
    image: '/images/market/big-bag.svg',
    theme: 'Market',
    rarity: 'common',
  },
  'sticker-market-car': {
    id: 'sticker-market-car',
    name: '红色小汽车',
    image: '/images/market/car.svg',
    theme: 'Market',
    rarity: 'common',
  },

  // Hear theme stickers
  'sticker-hear-rooster': {
    id: 'sticker-hear-rooster',
    name: '喔喔叫的公鸡',
    image: '/images/hear/rooster.svg',
    theme: 'Hear',
    rarity: 'common',
  },

  // Water theme stickers
  'sticker-water-swim': {
    id: 'sticker-water-swim',
    name: '会游泳的小熊',
    image: '/images/water/swim.svg',
    theme: 'Water',
    rarity: 'common',
  },

  // PlayColors theme stickers
  'sticker-playcolors-paint': {
    id: 'sticker-playcolors-paint',
    name: '涂好颜色的小恐龙',
    image: '/images/playcolors/paint-2-3.svg',
    theme: 'PlayColors',
    rarity: 'common',
  },
  'sticker-playcolors-dino': {
    id: 'sticker-playcolors-dino',
    name: '会飞的彩色恐龙',
    image: '/images/playcolors/dino.svg',
    theme: 'PlayColors',
    rarity: 'common',
  },

  // Picnic theme stickers
  'sticker-picnic-morning': {
    id: 'sticker-picnic-morning',
    name: '晴朗的早上',
    image: '/images/picnic/morning.svg',
    theme: 'Picnic',
    rarity: 'common',
  },

  // Pudding theme stickers
  'sticker-pudding-cupcake': {
    id: 'sticker-pudding-cupcake',
    name: '小熊爱吃的纸杯蛋糕',
    image: '/images/pudding/cupcakes.svg',
    theme: 'Pudding',
    rarity: 'common',
  },

  // Delivery theme stickers
  'sticker-delivery-bear': {
    id: 'sticker-delivery-bear',
    name: '送货小熊',
    image: '/images/delivery/deliver.svg',
    theme: 'Delivery',
    rarity: 'common',
  },
  'sticker-delivery-ship': {
    id: 'sticker-delivery-ship',
    name: '多漂亮的轮船',
    image: '/images/delivery/ship.svg',
    theme: 'Delivery',
    rarity: 'common',
  },

  // Sun theme stickers
  'sticker-sun-sun': {
    id: 'sticker-sun-sun',
    name: '早上好，太阳',
    image: '/images/sun/sun.svg',
    theme: 'Sun',
    rarity: 'common',
  },

  // Shapes theme stickers
  'sticker-shapes-heart': {
    id: 'sticker-shapes-heart',
    name: '爱心形状',
    image: '/images/shapes/heart.svg',
    theme: 'Shapes',
    rarity: 'common',
  },

  // Bell theme stickers
  'sticker-bell-bell': {
    id: 'sticker-bell-bell',
    name: '叮铃小铃铛',
    image: '/images/bell/bell.svg',
    theme: 'Bell',
    rarity: 'common',
  },

  // Christmas theme stickers
  'sticker-christmas-santa': {
    id: 'sticker-christmas-santa',
    name: '圣诞老人',
    image: '/images/christmas/santa.svg',
    theme: 'Christmas',
    rarity: 'common',
  },

  'sticker-animalband-octopus': {
    id: 'sticker-animalband-octopus',
    name: '章鱼小乐手',
    image: '/images/animalband/octopus.svg',
    theme: 'AnimalBand',
    rarity: 'common',
  },

  // Bingo theme stickers
  'sticker-bingo-dog': {
    id: 'sticker-bingo-dog',
    name: '小狗 Bingo',
    image: '/images/bingo/bingo.svg',
    theme: 'Bingo',
    rarity: 'common',
  },

  // Phonics stickers
  'sticker-phonics-ant': {
    id: 'sticker-phonics-ant',
    name: '小蚂蚁 Nat',
    image: '/images/phonics/word-ant.svg',
    theme: 'Phonics1',
    rarity: 'common',
  },

  // Special stickers
  'sticker-perfect-score': {
    id: 'sticker-perfect-score',
    name: '完美无缺',
    image: '/images/stickers/perfect.svg',
    theme: 'Numbers',
    rarity: 'epic',
  },
  'sticker-fast-learner': {
    id: 'sticker-fast-learner',
    name: '快速学习者',
    image: '/images/stickers/fast.svg',
    theme: 'Numbers',
    rarity: 'rare',
  },
}

// Helper function to check if user has earned a badge
export function checkBadgeEarned(
  badge: BadgeConfig,
  userProfile: {
    totalStars: number
    consecutiveDays: number
    lessons: Record<string, any>
  }
): boolean {
  if (!badge || !badge.condition) {
    console.warn('[Rewards] Invalid badge configuration:', badge)
    return false
  }

  const { condition } = badge

  switch (condition.type) {
    case 'stars':
      return userProfile.totalStars >= condition.value

    case 'consecutive':
      return userProfile.consecutiveDays >= condition.value

    case 'lessons':
      const completedCount = Object.values(userProfile.lessons).filter(
        (lesson: any) => lesson.completed
      ).length
      return completedCount >= condition.value

    case 'theme':
      if (!condition.theme) return false
      const themeCompletedCount = Object.entries(userProfile.lessons).filter(
        ([lessonId, lesson]: [string, any]) =>
          lessonId.includes(condition.theme!.toLowerCase()) && lesson.completed
      ).length
      return themeCompletedCount >= condition.value

    default:
      return false
  }
}

// Helper function to get newly earned badges
export function getNewlyEarnedBadges(
  currentBadges: string[],
  userProfile: {
    totalStars: number
    consecutiveDays: number
    lessons: Record<string, any>
  }
): BadgeConfig[] {
  const newBadges: BadgeConfig[] = []

  Object.values(BADGES).forEach((badge) => {
    if (!currentBadges.includes(badge.id) && checkBadgeEarned(badge, userProfile)) {
      newBadges.push(badge)
    }
  })

  return newBadges
}

// Helper function to get sticker by ID
export function getStickerById(id: string): StickerConfig | null {
  return STICKERS[id] || null
}

// Helper function to get all badges
export function getAllBadges(): BadgeConfig[] {
  return Object.values(BADGES)
}

// Helper function to get all stickers
export function getAllStickers(): StickerConfig[] {
  return Object.values(STICKERS)
}

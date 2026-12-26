
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TextContent, BilingualText } from '@/types'

export type Language = 'en' | 'zh'

// Helper function to get text based on current language
export function getLocalizedText(text: TextContent | undefined, language: Language): string {
  if (!text) return ''
  if (typeof text === 'string') return text
  return text[language] || text.en || text.zh || ''
}

// All translations for the app
export const translations = {
  en: {
    // HomePage
    appTitle: 'Baby English',
    appSubtitle: "Let's learn English together!",
    loading: 'Loading...',
    level: 'Level',
    startLearning: 'Start Learning',
    exploreLearningMap: 'Explore the learning map',
    lifeIsland: "Little Bear's Island",
    lifeIslandDesc: 'Listen, move and talk together',
    picturebooks: 'Picture Books',
    picturebooksDesc: 'Lift the flaps and listen',
    bookshelf: 'Bookshelf',
    startReading: 'Start reading',
    readAgain: 'Read again',
    previousPage: 'Previous page',
    nextPage: 'Next page',
    bookFinished: 'Read it all',
    bookContinue: 'Up to page {n}',
    bookFlaps: '{n} flaps to lift',
    bookInteractions: '{n} things to tap',
    rotateForBook: 'Turn the phone sideways for a bigger book',
    autoRead: 'Auto read',
    tapToRead: 'Tap to read',
    readingSpeed: 'Reading speed',
    rewardHouse: 'Rewards',
    viewCollection: 'View your collection',
    reviewIsland: 'Review',
    resetProgress: 'Reset Progress',
    resetConfirmTitle: 'Are you sure you want to reset?',
    resetConfirmMessage: 'This will clear all learning progress, stars, coins, and badges. This cannot be undone!',
    cancel: 'Cancel',
    confirmReset: 'Confirm Reset',
    
    // LearningMapPage
    backToHome: 'Back to Home',
    learningMap: 'S1 Learning Map',
    completed: 'completed',
    moreThemesComing: 'More themes coming soon... 🚀',
    
    // ThemePage
    backToMap: '← Map',
    upNext: 'Up next ▶',
    
    // Theme names
    'theme.numbers': 'Numbers',
    'theme.letters': 'Letters',
    'theme.colors': 'Colors',
    'theme.animals': 'Animals',
    'theme.farm': 'Farm',
    'theme.fruits': 'Fruits',
    'theme.social': 'Social',
    'theme.body': 'Body',
    'theme.family': 'Family',
    'theme.things': 'Things',
    'theme.pet': 'Pet',
    'theme.habit': 'Habit',
    'theme.seasons': 'Seasons',
    'theme.bingo': 'Bingo',
    'theme.marriage': 'Marriage',
    'theme.house': 'Hide & Seek',
    'theme.market': 'Market',
    'theme.animalband': 'The animal band',
    'theme.hear': 'What Do You Hear?',
    'theme.water': 'Playing in the Water',
    'theme.playcolors': "Let's Play With Colors",
    'theme.picnic': 'Picnic',
    'theme.pudding': 'Do You Like Pickle Pudding?',
    'theme.delivery': 'Happy Delivery',
    'theme.sun': 'Good Morning, Sun',
    'theme.shapes': 'The Shape Song',
    'theme.bell': 'Jingle Jingle Little Bell',
    'theme.christmas': 'What Do You Want for Christmas?',
    'theme.phonics1': 'Phonics 1: s a t p i n',
    phonicsTrack: 'Phonics',
    phonicsTrackDesc: 'Letter sounds and blending, ages 4-6',
    phonicsUnit: 'Unit {n}',
    'phonics.stage1': 'Stage 1 · Letter sounds and short words',
    'phonics.stage2': 'Stage 2 · Two letters, one sound',
    'phonics.stage3': 'Stage 3 · Consonant blends',
    'phonics.stage4': 'Stage 4 · Long vowels',
    'phonics.stage5': 'Stage 5 · More vowel teams',
    backToPhonics: '← Phonics',
    practiceRecord: 'Practice record',
    practiceRecordEmpty: 'Finish a lesson to see how each skill is going.',
    'skill.sounds': 'Letter sounds',
    'skill.blending': 'Blending',
    'skill.segmenting': 'Hearing sounds in words',
    'skill.spelling': 'Spelling',
    'status.new': 'Not started',
    'status.learning': 'Practicing',
    'status.secure': 'Secure',
    rightOnOwn: 'Right on own',
    hintsUsed: 'Hints',
    practiceDays: 'Days',
    reviewToday: 'Review today',
    unitCheckResult: 'Unit check, new words:',
    practiceRecordNote: 'Secure = right on own at least 80% of the time, on two different days.',
    
    // LessonPage
    exit: '← Exit',
    awesome: 'Awesome!',
    'result.3': 'Perfect!',
    'result.2': 'Great job!',
    'result.1': 'Well done!',
    'result.hint.2': 'Play again to get 3 stars!',
    'result.hint.1': 'Practice again for more stars!',
    perfectRounds: 'Perfect rounds:',
    earned: 'Earned',
    coins: 'coins',
    continueAdventure: 'Continue',
    nextLesson: 'Next:',
    lessonList: 'All lessons',
    
    // Interactions
    excellent: 'Excellent! 🎉',
    tapEachSound: 'Tap each letter to hear its sound',
    blendIt: 'Tap the arrow to blend!',
    whichPicture: 'Which picture is it?',
    withMe: 'Learn with me',
    onYourOwn: 'Your turn',
    readItYourself: 'Read it yourself, then pick the picture',
    hearTheWord: 'Hear the word (hint)',
    tapEachDot: 'Tap each dot and say each sound',
    placeThenCheck: 'Put the letters in, then check. Tap a letter to take it out.',
    checkIt: 'Check',
    soundNumber: 'Sound',
    tryAgain: 'Try again! 😊',
    attempts: 'Attempts',
    
    // VoiceRepeat
    micPermissionNeeded: 'Microphone Permission Needed',
    micPermissionMessage: 'Please allow microphone access in browser settings, then refresh the page.',
    skipThisLevel: 'Skip this level',
    listenAndRepeat: 'Listen and repeat out loud',
    listening: 'Listening...',
    listenOption: 'Listen to this answer',
    recognized: 'Recognized',
    greatPronunciation: 'Excellent! Great pronunciation!',
    keepItUp: 'Keep it up!',
    voiceTip: '💡 Tip: This is optional. Click "Skip" to continue learning',
    speakClearly: 'Speak clearly near the microphone',
    browserNotSupported: 'Your browser does not support voice recognition',
    
    // DragMatch
    images: 'Images',
    wordCards: 'Word Cards',
    completedCount: 'Completed',
    perfectMatch: 'Perfect match!',
    
    // AnimalIdentification
    checkFlashingOption: '💡 Check the flashing option!',
    
    // FlashCards
    playAll: 'Play all',
    stopPlaying: 'Stop',
    hideWords: 'Hide words',
    heardCount: 'Heard',
    nextStep: 'Next →',
    tapEveryCard: 'Tap every card to hear it',
    
    // MemoryMatch
    allMatched: 'All matched! 🎉',
    cardNumber: 'Card',
    
    // StoryPlayer
    playStory: '▶ Play the story',
    watchAgain: 'Watch again',
    
    // PhotoTap
    tapEveryone: 'Tap everyone in the photo',
    
    // CountTap
    tapToCount: 'Tap each one to count',
    countAgain: 'Count again',
    
    // FindAll
    foundCount: 'Found',

    // ShoppingList
    myShoppingList: 'My shopping list',
    pickForList: 'Tap the things you want',
    tapToRemove: 'Tap a thing on the list to take it off',
    
    // RewardPage
    rewardHouseTitle: '🎁 Rewards',
    totalStars: 'Total Stars',
    totalCoins: 'Total Coins',
    badgeCount: 'Badges',
    myBadges: '🏆 My Badges',
    stickerCollection: '✨ Sticker Collection',
    locked: '🔒 Locked',
    
    // Badge names
    'badge.first-star': 'First Steps',
    'badge.10-stars': 'Rising Star',
    'badge.25-stars': 'Shining Star',
    'badge.50-stars': 'Superstar',
    'badge.3-days': 'Consistent',
    'badge.7-days': 'Weekly Champion',
    'badge.30-days': 'Monthly Master',
    
    // Badge descriptions
    'badge.first-star.desc': 'Earned your first star',
    'badge.10-stars.desc': 'Earned 10 stars',
    'badge.25-stars.desc': 'Earned 25 stars',
    'badge.50-stars.desc': 'Earned 50 stars',
    'badge.3-days.desc': 'Learned for 3 consecutive days',
    'badge.7-days.desc': 'Learned for 7 consecutive days',
    'badge.30-days.desc': 'Learned for 30 consecutive days',
    
    // ReviewPage
    reviewIslandTitle: '📝 Review Island',
    comingSoon: 'Coming Soon',
    reviewComingSoonMessage: 'Review feature is under development...',
    
    // Language settings
    language: 'Language',
    english: 'English',
    chinese: '中文',
  },
  zh: {
    // HomePage
    appTitle: 'Baby English',
    appSubtitle: '和我一起学英语吧！',
    loading: '加载中...',
    level: '等级',
    startLearning: '开始学习',
    exploreLearningMap: '探索学习地图',
    lifeIsland: '小熊生活岛',
    lifeIslandDesc: '听一听，动一动，一起说',
    picturebooks: '绘本',
    picturebooksDesc: '翻开折页，听故事',
    bookshelf: '书架',
    startReading: '开始读',
    readAgain: '再读一遍',
    previousPage: '上一页',
    nextPage: '下一页',
    bookFinished: '读完啦',
    bookContinue: '读到第 {n} 页',
    bookFlaps: '{n} 个折页可以翻',
    bookInteractions: '{n} 处可以点',
    rotateForBook: '把手机横过来，书会更大',
    autoRead: '自动读',
    tapToRead: '点读',
    readingSpeed: '朗读速度',
    rewardHouse: '奖励屋',
    viewCollection: '查看你的收藏',
    reviewIsland: '复习岛',
    resetProgress: '重置进度',
    resetConfirmTitle: '确定要重置吗？',
    resetConfirmMessage: '这将清除所有学习进度、星星、金币和徽章。此操作无法撤销！',
    cancel: '取消',
    confirmReset: '确认重置',
    
    // LearningMapPage
    backToHome: '返回首页',
    learningMap: 'S1 学习地图',
    completed: '完成',
    moreThemesComing: '更多主题即将推出... 🚀',
    
    // ThemePage
    backToMap: '← 学习地图',
    upNext: '接下来学这一课 ▶',
    
    // Theme names
    'theme.numbers': '数字',
    'theme.letters': '字母',
    'theme.colors': '颜色',
    'theme.animals': '动物',
    'theme.farm': '农场',
    'theme.fruits': '水果',
    'theme.social': '社交',
    'theme.body': '身体',
    'theme.family': '家人',
    'theme.things': '物品',
    'theme.pet': '宠物',
    'theme.habit': '习惯',
    'theme.seasons': '四季',
    'theme.bingo': 'Bingo 动一动',
    'theme.marriage': '婚礼',
    'theme.house': '捉迷藏',
    'theme.market': '去市场',
    'theme.animalband': '动物乐队',
    'theme.hear': '你听到了什么',
    'theme.water': '玩水',
    'theme.playcolors': '一起玩颜色',
    'theme.picnic': '野餐',
    'theme.pudding': '你喜欢吗',
    'theme.delivery': '快乐送货',
    'theme.sun': '早上好，太阳',
    'theme.shapes': '形状歌',
    'theme.bell': '小铃铛',
    'theme.christmas': '圣诞节想要什么',
    'theme.phonics1': '拼读 1: s a t p i n',
    phonicsTrack: '自然拼读',
    phonicsTrackDesc: '字母音和拼读, 适合 4-6 岁',
    phonicsUnit: '第 {n} 单元',
    'phonics.stage1': '阶段 1 · 字母音和短元音词',
    'phonics.stage2': '阶段 2 · 两个字母一个音',
    'phonics.stage3': '阶段 3 · 辅音连缀',
    'phonics.stage4': '阶段 4 · 长元音',
    'phonics.stage5': '阶段 5 · 其他元音组合',
    backToPhonics: '← 自然拼读',
    practiceRecord: '学习记录',
    practiceRecordEmpty: '完成一课后, 这里会显示每项技能的掌握情况。',
    'skill.sounds': '字母音',
    'skill.blending': '合音 (拼读)',
    'skill.segmenting': '拆音',
    'skill.spelling': '拼词',
    'status.new': '未开始',
    'status.learning': '练习中',
    'status.secure': '已掌握',
    rightOnOwn: '独立做对',
    hintsUsed: '提示',
    practiceDays: '练习天数',
    reviewToday: '建议今天复习',
    unitCheckResult: '单元小测 (没学过的词):',
    practiceRecordNote: '已掌握 = 在不同的两天里, 独立做对都在 80% 以上。',
    
    // LessonPage
    exit: '← 退出',
    awesome: '太棒了!',
    'result.3': '太完美了!',
    'result.2': '真棒!',
    'result.1': '完成啦!',
    'result.hint.2': '再玩一次, 争取三颗星!',
    'result.hint.1': '多练几次, 星星会更多!',
    perfectRounds: '满分关卡:',
    earned: '获得',
    coins: '金币',
    continueAdventure: '继续探险',
    nextLesson: '下一课:',
    lessonList: '课程列表',
    
    // Interactions
    excellent: '太棒了! 🎉',
    tapEachSound: '点每个字母, 听它的音',
    blendIt: '点箭头, 把音拼起来!',
    whichPicture: '是哪张图?',
    withMe: '跟我练',
    onYourOwn: '自己试',
    readItYourself: '自己读一读, 再选图',
    hearTheWord: '听一听 (算一次提示)',
    tapEachDot: '依次点圆点, 说出每个音',
    placeThenCheck: '把字母放进格子, 再点检查; 点格子里的字母可以拿回来',
    checkIt: '检查',
    soundNumber: '第几个音',
    tryAgain: '再试一次! 😊',
    attempts: '尝试次数',
    
    // VoiceRepeat
    micPermissionNeeded: '需要麦克风权限',
    micPermissionMessage: '请在浏览器设置中允许使用麦克风，然后刷新页面重试。',
    skipThisLevel: '跳过这一关',
    listenAndRepeat: '听完后，请大声重复',
    listening: '正在聆听...',
    listenOption: '听这个答案',
    recognized: '识别到',
    greatPronunciation: '太棒了！发音很标准！',
    keepItUp: '继续加油！',
    voiceTip: '💡 提示：这是可选练习，点击"跳过"可以继续学习',
    speakClearly: '说话时请靠近麦克风，发音清晰',
    browserNotSupported: '您的浏览器不支持语音识别功能',
    
    // DragMatch
    images: '图片',
    wordCards: '单词卡片',
    completedCount: '已完成',
    perfectMatch: '完美匹配!',
    
    // AnimalIdentification
    checkFlashingOption: '💡 看看闪烁的选项!',
    
    // FlashCards
    playAll: '全部读一遍',
    stopPlaying: '停下来',
    hideWords: '遮住单词',
    heardCount: '已听',
    nextStep: '下一步 →',
    tapEveryCard: '每张卡片都点一下，听一听',
    
    // MemoryMatch
    allMatched: '全部配对成功! 🎉',
    cardNumber: '卡片',
    
    // StoryPlayer
    playStory: '▶ 播放故事',
    watchAgain: '再看一遍',
    
    // PhotoTap
    tapEveryone: '把照片里的每个人都点一下',
    
    // CountTap
    tapToCount: '一个一个点, 数一数',
    countAgain: '再数一遍',
    
    // FindAll
    foundCount: '找到',

    // ShoppingList
    myShoppingList: '我的购物清单',
    pickForList: '点你想要的东西',
    tapToRemove: '点清单上的东西可以拿掉',
    
    // RewardPage
    rewardHouseTitle: '🎁 奖励屋',
    totalStars: '总星星数',
    totalCoins: '总金币数',
    badgeCount: '勋章数',
    myBadges: '🏆 我的勋章',
    stickerCollection: '✨ 贴纸收集',
    locked: '🔒 未解锁',
    
    // Badge names
    'badge.first-star': '初出茅庐',
    'badge.10-stars': '小有成就',
    'badge.25-stars': '璀璨之星',
    'badge.50-stars': '星光闪耀',
    'badge.3-days': '坚持不懈',
    'badge.7-days': '一周达人',
    'badge.30-days': '月度冠军',
    
    // Badge descriptions
    'badge.first-star.desc': '获得第一颗星星',
    'badge.10-stars.desc': '获得10颗星星',
    'badge.25-stars.desc': '获得25颗星星',
    'badge.50-stars.desc': '获得50颗星星',
    'badge.3-days.desc': '连续学习3天',
    'badge.7-days.desc': '连续学习7天',
    'badge.30-days.desc': '连续学习30天',
    
    // ReviewPage
    reviewIslandTitle: '📝 复习岛',
    comingSoon: '即将推出',
    reviewComingSoonMessage: '复习功能正在开发中...',
    
    // Language settings
    language: '语言',
    english: 'English',
    chinese: '中文',
  },
} as const

export type TranslationKey = keyof typeof translations.en

interface LanguageStore {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: TranslationKey) => string
}

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set, get) => ({
      language: 'en', // Default to English
      
      setLanguage: (lang: Language) => {
        set({ language: lang })
      },
      
      t: (key: TranslationKey) => {
        const { language } = get()
        return translations[language][key] || key
      },
    }),
    {
      name: 'baby-english-language',
    }
  )
)

// Hook for convenience
export const useTranslation = () => {
  const { language, setLanguage, t } = useLanguageStore()
  return { language, setLanguage, t }
}

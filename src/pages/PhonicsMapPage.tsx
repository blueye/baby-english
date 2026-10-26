import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import LanguageSwitch from '@/components/ui/LanguageSwitch'
import { useUserStore } from '@/stores/userStore'
import { TranslationKey, useTranslation } from '@/stores/languageStore'
import { PHONICS_STAGES, PHONICS_THEMES, ThemeInfo } from '@/data/themes'
import { getLessonsByTheme } from '@/data/lessons'
import { PracticeRecord } from '@/types'
import { PHONICS_SKILLS, SkillStatus, unitMastery } from '@/utils/practice'

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u'])

/** 每个阶段第一个单元的编号，单元从 1 开始连续编号 */
const STAGE_START = PHONICS_STAGES.map((_, i) => 1 + PHONICS_STAGES.slice(0, i).reduce((sum, stage) => sum + stage.units.length, 0))

/** 单元学的音，元音红色、辅音蓝色，与拼读关卡里的字母颜色一致 */
function SoundLabel({ sounds }: { sounds: string }) {
    return (
        <div className="font-letters text-3xl font-bold tracking-wide">
            {sounds.split(' ').map((sound, i) => (
                <span key={i} className={`mx-1 ${VOWELS.has(sound) ? 'text-red-500' : 'text-blue-700'}`}>
                    {sound}
                </span>
            ))}
        </div>
    )
}

const STATUS_STYLE: Record<SkillStatus, string> = {
    new: 'bg-gray-100 text-gray-500',
    learning: 'bg-yellow-100 text-yellow-800',
    secure: 'bg-green-100 text-green-800',
}

/** 给家长看的学习记录：每项技能最近的独立正确率、提示次数、练习天数，没掌握又不是今天练的就提示复习 */
function PracticePanel({ unit, title, records }: { unit: ThemeInfo; title: string; records: PracticeRecord[] }) {
    const navigate = useNavigate()
    const { t } = useTranslation()
    const { skills, unseen } = unitMastery(records, unit.id)
    const started = PHONICS_SKILLS.some((skill) => skills[skill].status !== 'new')

    return (
        <div className="bg-white rounded-3xl border-4 border-gray-200 shadow p-5 mb-10">
            <h2 className="text-2xl font-bold mb-3">
                {t('practiceRecord')} · {title}
            </h2>
            {!started ? (
                <p className="text-lg text-gray-500">{t('practiceRecordEmpty')}</p>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {PHONICS_SKILLS.map((skill) => {
                            const mastery = skills[skill]
                            const lesson = unit.review?.[skill]
                            return (
                                <div key={skill} className="flex items-center justify-between gap-3 rounded-2xl bg-gray-50 px-4 py-3">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xl font-bold">{t(`skill.${skill}` as TranslationKey)}</span>
                                            <span className={`px-2 rounded-full text-sm font-bold ${STATUS_STYLE[mastery.status]}`}>
                                                {t(`status.${mastery.status}` as TranslationKey)}
                                            </span>
                                        </div>
                                        {mastery.items > 0 && (
                                            <div className="text-gray-600 mt-1">
                                                {t('rightOnOwn')} {mastery.independent} / {mastery.items} · {t('hintsUsed')} {mastery.hints} · {t('practiceDays')} {mastery.days}
                                            </div>
                                        )}
                                    </div>
                                    {mastery.review && lesson && (
                                        <Button onClick={() => navigate(`/lesson/s1-${unit.id}-${lesson}`)} variant="secondary" size="small">
                                            {t('reviewToday')}
                                        </Button>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                    {unseen && (
                        <p className="text-lg mt-3">
                            {t('unitCheckResult')} {t('rightOnOwn')} {unseen.independent} / {unseen.items} ({unseen.date})
                        </p>
                    )}
                    <p className="text-sm text-gray-500 mt-3">{t('practiceRecordNote')}</p>
                </>
            )}
        </div>
    )
}

/**
 * 自然拼读地图：按阶段列出全部单元，单元按顺序解锁（第一单元随时可进），
 * 还没做的单元显示"即将推出"，让家长看到整条学习路线；上面是已开放单元的学习记录。
 */
const PhonicsMapPage: React.FC = () => {
    const navigate = useNavigate()
    const { profile } = useUserStore()
    const { t } = useTranslation()

    const lessons = profile?.lessons ?? {}
    // 课程 id 是 s1-phonics{n}-{order}，带上两边的连字符，避免 phonics1 匹配到 phonics10
    const lessonsOf = (themeId: string) => Object.keys(lessons).filter((key) => key.includes(`-${themeId}-`))

    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-blue-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <Button onClick={() => navigate('/')} variant="outline" size="medium" icon={<span className="text-2xl">🏠</span>}>
                        {t('backToHome')}
                    </Button>
                    <h1 className="text-4xl font-bold text-center">🔤 {t('phonicsTrack')}</h1>
                    <LanguageSwitch compact />
                </div>
                <p className="text-xl text-gray-600 text-center mb-8">{t('phonicsTrackDesc')}</p>

                {PHONICS_THEMES.map((unit) => (
                    <PracticePanel key={unit.id} unit={unit} title={t('phonicsUnit').replace('{n}', unit.id.replace('phonics', ''))} records={profile?.practice ?? []} />
                ))}

                {PHONICS_STAGES.map((stage, stageIndex) => (
                    <section key={stage.nameKey} className="mb-10">
                        <h2 className="text-2xl font-bold mb-4">{t(stage.nameKey)}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {stage.units.map((sounds, unitIndex) => {
                                const n = STAGE_START[stageIndex] + unitIndex
                                const theme = PHONICS_THEMES.find((item) => item.id === `phonics${n}`)
                                const title = t('phonicsUnit').replace('{n}', String(n))

                                // Card 自带的入场动画会把 opacity 设回 1，所以半透明加在外层
                                if (!theme) {
                                    return (
                                        <div key={n} className="opacity-50">
                                            <Card className="h-60 flex flex-col items-center justify-center">
                                                <div className="text-xl font-bold text-gray-500 mb-3">{title}</div>
                                                <SoundLabel sounds={sounds} />
                                                <p className="text-lg text-gray-500 mt-4">{t('comingSoon')}</p>
                                            </Card>
                                        </div>
                                    )
                                }

                                // 自身已有进度也算解锁，以后在中间插入单元也不会把学过的重新锁上
                                const previous = `phonics${n - 1}`
                                const isUnlocked = !!theme.alwaysUnlocked || lessonsOf(previous).length > 0 || lessonsOf(theme.id).length > 0
                                // 只数现有的课，单元调整过课数时旧进度里多出来的课不算
                                const completed = getLessonsByTheme(theme.id).filter((lesson) => lessons[lesson.id]?.completed).length

                                return (
                                    <motion.div key={n} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: n * 0.05 }}>
                                        <Card
                                            variant="lesson"
                                            locked={!isUnlocked}
                                            completed={completed === theme.lessons}
                                            onClick={() => isUnlocked && navigate(`/theme/${theme.id}`)}
                                            className="h-60 flex flex-col items-center justify-center relative pb-10"
                                        >
                                            <div className="text-5xl mb-1">{theme.icon}</div>
                                            <div className="text-xl font-bold text-gray-600 mb-1">{title}</div>
                                            <SoundLabel sounds={sounds} />
                                            <p className="text-lg text-gray-600 mt-2">
                                                {completed} / {theme.lessons} {t('completed')}
                                            </p>
                                            <div className="absolute bottom-4 left-4 right-4">
                                                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                                                    <motion.div
                                                        className="h-full bg-success rounded-full"
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${(completed / theme.lessons) * 100}%` }}
                                                        transition={{ duration: 0.5, delay: 0.3 }}
                                                    />
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    )
}

export default PhonicsMapPage

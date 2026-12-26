import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { LessonOption, LessonStage } from '@/types'
import Button from '@/components/ui/Button'
import { useClipPlayer } from '@/hooks/useClipPlayer'
import { useTranslation, getLocalizedText } from '@/stores/languageStore'

interface ShoppingListProps {
    stage: LessonStage
    onComplete: (mistakes: number) => void
}

/**
 * ShoppingList Component（写清单）
 *
 * - 右边摆着可以挑的东西，点一样就读出小熊的话（"I want a red car!"），并写到左边的购物清单上；
 *   清单标题可以用 stage.listTitle 换掉，比如写给圣诞老人的愿望单
 * - 清单写满 listSize 样后读结束语（stage.finale），出现"下一步"；点清单上的东西可以拿掉重挑
 * - 自己挑，没有对错，本关不计分
 */
const ShoppingList: React.FC<ShoppingListProps> = ({ stage, onComplete }) => {
    const [list, setList] = useState<string[]>([])
    const [activeId, setActiveId] = useState<string | null>(null)
    const [showFinale, setShowFinale] = useState(false)
    // 读完一句后要看最新的清单是否写满，点击回调里的 list 可能是旧的，用 ref 记
    const listRef = useRef<string[]>([])
    const finalePlayedRef = useRef(false)
    const { play, stop } = useClipPlayer()
    const { t, language } = useTranslation()

    const options = stage.options || []
    const size = stage.listSize ?? 3
    const promptText = getLocalizedText(stage.prompt, language)
    const listTitle = stage.listTitle ? getLocalizedText(stage.listTitle, language) : `📝 ${t('myShoppingList')}`
    const full = list.length === size

    useEffect(() => {
        listRef.current = []
        setList([])
        setActiveId(null)
        setShowFinale(false)
        finalePlayedRef.current = false
    }, [stage.id])

    const updateList = (next: string[]) => {
        listRef.current = next
        setList(next)
    }

    const handlePick = async (option: LessonOption) => {
        const current = listRef.current
        if (!current.includes(option.id) && current.length < size) updateList([...current, option.id])
        setActiveId(option.id)

        // 被下一次点击打断时不接着播结束语，等最后读完的那一下再播
        const finished = option.audioUrl ? await play(option.audioUrl) : true
        if (!finished) return
        setActiveId(null)
        if (listRef.current.length === size && stage.finale && !finalePlayedRef.current) {
            finalePlayedRef.current = true
            setShowFinale(true)
            await play(stage.finale.audioUrl)
        }
    }

    const handleRemove = (id: string) => updateList(listRef.current.filter((item) => item !== id))

    const handleNext = () => {
        stop()
        onComplete(0)
    }

    return (
        <div className="flex flex-col items-center p-4 md:p-6">
            {promptText && <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">{promptText}</h2>}

            <div className="flex w-full max-w-5xl flex-col items-center gap-6 md:flex-row md:items-start">
                {/* The list */}
                <div className="w-full max-w-xs flex-shrink-0 rounded-3xl border-4 border-yellow-300 bg-yellow-50 p-4 shadow-lg">
                    <div className="mb-3 text-center text-2xl font-bold text-yellow-800">{listTitle}</div>
                    <div className="flex flex-col gap-3">
                        {Array.from({ length: size }, (_, i) => {
                            const option = options.find((item) => item.id === list[i])
                            if (!option) {
                                return (
                                    <div
                                        key={`empty-${i}`}
                                        className="flex min-h-[80px] items-center justify-center rounded-2xl border-4 border-dashed border-yellow-300 text-2xl font-bold text-yellow-400"
                                    >
                                        {i + 1}
                                    </div>
                                )
                            }
                            return (
                                <motion.button
                                    key={option.id}
                                    onClick={() => handleRemove(option.id)}
                                    aria-label={option.value}
                                    className="flex min-h-[80px] w-full items-center gap-3 rounded-2xl border-4 border-success bg-white px-3 text-left touch-manipulation cursor-pointer"
                                    initial={{ scale: 0.6, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ type: 'spring', duration: 0.4 }}
                                >
                                    {option.image && <img src={option.image} alt="" className="h-16 w-20 flex-shrink-0 object-contain" draggable={false} />}
                                    <span className="flex-1 text-2xl font-bold">{option.value}</span>
                                    <span className="text-2xl text-success">✓</span>
                                </motion.button>
                            )
                        })}
                    </div>
                </div>

                {/* Things to pick */}
                <div className="grid w-full flex-1 grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
                    {options.map((option) => {
                        const picked = list.includes(option.id)
                        let border = 'border-gray-200'
                        if (activeId === option.id) border = 'border-secondary'
                        else if (picked) border = 'border-success'
                        return (
                            <motion.button
                                key={option.id}
                                onClick={() => handlePick(option)}
                                aria-label={option.value}
                                className={`
                  flex flex-col items-center rounded-3xl border-4 bg-white p-2 touch-manipulation cursor-pointer transition-colors duration-300
                  ${border} ${full && !picked ? 'opacity-50' : ''}
                `}
                                whileTap={{ scale: 0.92 }}
                            >
                                {option.image && <img src={option.image} alt="" className="w-full aspect-[4/3] object-contain" draggable={false} />}
                                <div className="mt-1 text-xl font-bold">{option.value}</div>
                            </motion.button>
                        )
                    })}
                </div>
            </div>

            <div className="mt-6 min-h-[72px] text-center">
                {full ? (
                    <motion.div className="flex flex-col items-center gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        {showFinale && stage.finale && (
                            <div>
                                <div className="text-3xl font-bold text-success">{stage.finale.text.en}</div>
                                <div className="text-lg text-gray-500">{stage.finale.text.zh}</div>
                            </div>
                        )}
                        <Button onClick={handleNext} variant="success" size="large">
                            {t('nextStep')}
                        </Button>
                    </motion.div>
                ) : (
                    <div className="text-xl text-gray-500">{list.length ? t('tapToRemove') : t('pickForList')}</div>
                )}
            </div>
        </div>
    )
}

export default ShoppingList

import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import LanguageSwitch from '@/components/ui/LanguageSwitch'
import { BOOK_ART } from '@/components/book'
import { BOOK_SERIES, BOOKS } from '@/data/books'
import { useUserStore } from '@/stores/userStore'
import { getLocalizedText, useTranslation } from '@/stores/languageStore'

/** 绘本书架：按系列列出每本书，封面直接用书里封面那一页的画 */
const BookshelfPage: React.FC = () => {
    const navigate = useNavigate()
    const { t, language } = useTranslation()
    const progress = useUserStore((state) => state.profile?.books)

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-amber-50 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <Button onClick={() => navigate('/')} variant="outline" size="medium" icon={<span className="text-2xl">🏠</span>}>
                        {t('backToHome')}
                    </Button>
                    <h1 className="text-4xl font-bold text-center">📚 {t('picturebooks')}</h1>
                    <LanguageSwitch compact />
                </div>

                {BOOK_SERIES.map((series) => (
                    <section key={series.id} className="mb-10">
                        <h2 className="text-2xl font-bold mb-4">{getLocalizedText(series.name, language)}</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {series.books.map((id, i) => {
                                const { book } = BOOKS[id]
                                const cover = book.pages[0]
                                const art = BOOK_ART[id]
                                const Cover = art[cover.id].Base
                                const titleLine = cover.lines.find((line) => line.en === book.title.en)
                                const [titleX, titleY, titleWidth] = titleLine?.at ?? [0, 168, 800]
                                const titleSize = titleLine?.size ?? 76
                                const state = progress?.[id]
                                const flaps = book.pages.reduce((sum, page) => sum + page.flaps.length, 0)
                                const hasTap = Object.values(art).some((page) => Object.values(page.flaps).flat().some((panel) => panel.kind === 'tap'))
                                const status = state?.finished ? `✓ ${t('bookFinished')}` : state && state.page > 0 ? t('bookContinue').replace('{n}', String(state.page + 1)) : t(hasTap ? 'bookInteractions' : 'bookFlaps').replace('{n}', String(flaps))
                                return (
                                    <motion.button
                                        key={id}
                                        onClick={() => navigate(`/books/${id}`)}
                                        className="text-left rounded-3xl bg-white shadow-xl overflow-hidden border-4 border-indigo-100 hover:border-indigo-300 transition-colors touch-manipulation"
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 * i }}
                                    >
                                        <div className="relative aspect-[16/9]">
                                            <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full">
                                                <Cover />
                                                <text x={titleX + titleWidth / 2} y={titleY + titleSize * 0.95} textAnchor="middle" fontFamily="Nunito, Arial, sans-serif" fontWeight={800} fontSize={titleSize} fill={titleLine?.color ?? cover.ink}>
                                                    {book.title.en}
                                                </text>
                                            </svg>
                                        </div>
                                        <div className="p-4">
                                            <div className="text-2xl font-bold">{book.title.en}</div>
                                            <div className="text-lg text-gray-500">{book.title.zh}</div>
                                            <div className={`mt-2 text-lg font-bold ${state?.finished ? 'text-primary-dark' : 'text-indigo-600'}`}>{status}</div>
                                        </div>
                                    </motion.button>
                                )
                            })}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    )
}

export default BookshelfPage

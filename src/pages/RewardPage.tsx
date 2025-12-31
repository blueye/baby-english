import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import LanguageSwitch from '@/components/ui/LanguageSwitch'
import { useUserStore } from '@/stores/userStore'
import { useTranslation } from '@/stores/languageStore'
import { getAllBadges, getAllStickers, BADGES, STICKERS } from '@/data/rewards'

const RewardPage: React.FC = () => {
    const navigate = useNavigate()
    const { profile } = useUserStore()
    const { t } = useTranslation()

    const allBadges = getAllBadges()
    const allStickers = getAllStickers()

    const userBadges = profile?.badges || []
    const userStickers = profile?.stickers || []

    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <Button
                        onClick={() => navigate('/')}
                        variant="outline"
                        size="medium"
                        icon={<span className="text-2xl">🏠</span>}
                    >
                        {t('backToHome')}
                    </Button>

                    <h1 className="text-4xl font-bold">{t('rewardHouseTitle')}</h1>

                    <LanguageSwitch compact />
                </div>

                {/* Stats */}
                {profile && (
                    <motion.div
                        className="grid grid-cols-3 gap-6 mb-12"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Card className="text-center p-8">
                            <div className="text-6xl mb-2">⭐</div>
                            <div className="text-4xl font-bold">{profile.totalStars}</div>
                            <div className="text-lg text-gray-600">{t('totalStars')}</div>
                        </Card>

                        <Card className="text-center p-8">
                            <div className="text-6xl mb-2">🪙</div>
                            <div className="text-4xl font-bold">{profile.totalCoins}</div>
                            <div className="text-lg text-gray-600">{t('totalCoins')}</div>
                        </Card>

                        <Card className="text-center p-8">
                            <div className="text-6xl mb-2">🏆</div>
                            <div className="text-4xl font-bold">{userBadges.length}</div>
                            <div className="text-lg text-gray-600">{t('badgeCount')}</div>
                        </Card>
                    </motion.div>
                )}

                {/* Badges Section */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold mb-6">{t('myBadges')}</h2>
                    <div className="grid grid-cols-4 gap-4">
                        {allBadges.map((badge) => {
                            const isEarned = userBadges.includes(badge.id)
                            return (
                                <motion.div
                                    key={badge.id}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Card
                                        className={`aspect-square flex flex-col items-center justify-center p-4 ${isEarned ? 'bg-gradient-to-br from-yellow-100 to-orange-100' : ''
                                            }`}
                                    >
                                        <div className={`text-6xl mb-2 ${!isEarned && 'opacity-30 grayscale'}`}>
                                            {badge.icon}
                                        </div>
                                        <div className={`text-sm font-bold text-center ${!isEarned && 'opacity-50'}`}>
                                            {badge.name}
                                        </div>
                                        {isEarned && (
                                            <div className="mt-2 text-xs text-gray-600 text-center">
                                                {badge.description}
                                            </div>
                                        )}
                                        {!isEarned && (
                                            <div className="mt-2 text-xs text-gray-400 text-center">
                                                {t('locked')}
                                            </div>
                                        )}
                                    </Card>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>

                {/* Stickers Section */}
                <div>
                    <h2 className="text-3xl font-bold mb-6">{t('stickerCollection')}</h2>
                    <div className="grid grid-cols-6 gap-4">
                        {allStickers.map((sticker) => {
                            const isCollected = userStickers.includes(sticker.id)
                            const rarityColors = {
                                common: 'border-gray-300',
                                rare: 'border-blue-400',
                                epic: 'border-purple-500',
                            }
                            const rarityBg = {
                                common: 'bg-gray-50',
                                rare: 'bg-blue-50',
                                epic: 'bg-purple-50',
                            }

                            return (
                                <motion.div
                                    key={sticker.id}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                    whileHover={isCollected ? { scale: 1.1 } : {}}
                                >
                                    <Card
                                        className={`aspect-square flex flex-col items-center justify-center p-2 border-4 ${isCollected ? `${rarityColors[sticker.rarity]} ${rarityBg[sticker.rarity]}` : 'border-gray-200'
                                            }`}
                                    >
                                        <div className={`text-4xl ${!isCollected && 'opacity-20 grayscale'}`}>
                                            🎭
                                        </div>
                                        <div className={`text-xs text-center mt-1 ${!isCollected && 'opacity-30'}`}>
                                            {sticker.name}
                                        </div>
                                        {!isCollected && (
                                            <div className="text-xs text-gray-400 mt-1">🔒</div>
                                        )}
                                    </Card>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RewardPage

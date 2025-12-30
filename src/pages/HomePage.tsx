import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useUserStore } from '@/stores/userStore'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

const HomePage: React.FC = () => {
    const navigate = useNavigate()
    const { profile, initializeUser, updateConsecutiveDays } = useUserStore()

    useEffect(() => {
        console.log('[HomePage] Component mounted')
        console.log('[HomePage] Profile:', profile)
        
        // Initialize user if not exists
        if (!profile) {
            console.log('[HomePage] Initializing new user')
            initializeUser('小宝贝')
        } else {
            // Update consecutive days
            console.log('[HomePage] Updating consecutive days')
            updateConsecutiveDays()
        }
    }, [])

    // Show loading if profile is not ready
    if (!profile) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-8xl mb-4 animate-bounce">🎓</div>
                    <p className="text-2xl text-gray-600">加载中...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    className="text-center mb-12 pt-8"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-6xl font-bold mb-4 text-primary">
                        🎓 Baby English
                    </h1>
                    <p className="text-2xl text-gray-600">
                        和我一起学英语吧！
                    </p>
                </motion.div>

                {/* User Profile Card */}
                {profile && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <Card className="mb-8 bg-gradient-to-r from-yellow-100 to-orange-100">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="text-6xl">👶</div>
                                    <div>
                                        <h2 className="text-3xl font-bold">{profile.name}</h2>
                                        <p className="text-lg text-gray-600">Level: {profile.level}</p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="text-center">
                                        <div className="text-3xl">⭐</div>
                                        <div className="text-2xl font-bold">{profile.totalStars}</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl">🪙</div>
                                        <div className="text-2xl font-bold">{profile.totalCoins}</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl">🔥</div>
                                        <div className="text-2xl font-bold">{profile.consecutiveDays}</div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                )}

                {/* Main Navigation */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <Card
                            variant="lesson"
                            onClick={() => navigate('/map')}
                            className="h-64 flex flex-col items-center justify-center cursor-pointer"
                        >
                            <div className="text-8xl mb-4">🗺️</div>
                            <h3 className="text-3xl font-bold">开始学习</h3>
                            <p className="text-lg text-gray-600 mt-2">探索学习地图</p>
                        </Card>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                    >
                        <Card
                            variant="reward"
                            onClick={() => navigate('/rewards')}
                            className="h-64 flex flex-col items-center justify-center cursor-pointer"
                        >
                            <div className="text-8xl mb-4">🎁</div>
                            <h3 className="text-3xl font-bold">奖励屋</h3>
                            <p className="text-lg text-gray-600 mt-2">查看你的收藏</p>
                        </Card>
                    </motion.div>
                </div>

                {/* Secondary Navigation */}
                <motion.div
                    className="flex gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <Button
                        onClick={() => navigate('/review')}
                        variant="outline"
                        size="large"
                        fullWidth
                        icon={<span className="text-3xl">📝</span>}
                    >
                        复习岛
                    </Button>
                </motion.div>

                {/* Fun Animation */}
                <motion.div
                    className="fixed bottom-10 right-10 text-8xl"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 3,
                        ease: 'easeInOut',
                    }}
                >
                    🎈
                </motion.div>
            </div>
        </div>
    )
}

export default HomePage

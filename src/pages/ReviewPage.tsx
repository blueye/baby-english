import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

const ReviewPage: React.FC = () => {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <Button
                        onClick={() => navigate('/')}
                        variant="outline"
                        size="medium"
                        icon={<span className="text-2xl">🏠</span>}
                    >
                        返回首页
                    </Button>

                    <h1 className="text-4xl font-bold">📝 复习岛</h1>

                    <div className="w-40" />
                </div>

                {/* Coming Soon */}
                <motion.div
                    className="text-center py-20"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <div className="text-9xl mb-8">🚧</div>
                    <h2 className="text-5xl font-bold mb-4">即将推出</h2>
                    <p className="text-2xl text-gray-600">
                        复习功能正在开发中...
                    </p>
                </motion.div>
            </div>
        </div>
    )
}

export default ReviewPage

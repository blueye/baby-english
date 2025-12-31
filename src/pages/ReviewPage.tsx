import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import LanguageSwitch from '@/components/ui/LanguageSwitch'
import { useTranslation } from '@/stores/languageStore'

const ReviewPage: React.FC = () => {
    const navigate = useNavigate()
    const { t } = useTranslation()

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
                        {t('backToHome')}
                    </Button>

                    <h1 className="text-4xl font-bold">{t('reviewIslandTitle')}</h1>

                    <LanguageSwitch compact />
                </div>

                {/* Coming Soon */}
                <motion.div
                    className="text-center py-20"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <div className="text-9xl mb-8">🚧</div>
                    <h2 className="text-5xl font-bold mb-4">{t('comingSoon')}</h2>
                    <p className="text-2xl text-gray-600">
                        {t('reviewComingSoonMessage')}
                    </p>
                </motion.div>
            </div>
        </div>
    )
}

export default ReviewPage

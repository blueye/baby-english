import React from 'react'
import { motion } from 'framer-motion'
import { useLanguageStore, Language } from '@/stores/languageStore'

interface LanguageSwitchProps {
    className?: string
    compact?: boolean
}

const LanguageSwitch: React.FC<LanguageSwitchProps> = ({ className = '', compact = false }) => {
    const { language, setLanguage, t } = useLanguageStore()

    const toggleLanguage = () => {
        const newLang: Language = language === 'en' ? 'zh' : 'en'
        setLanguage(newLang)
    }

    if (compact) {
        return (
            <motion.button
                onClick={toggleLanguage}
                className={`
          min-h-[56px] px-4 rounded-2xl
          bg-white border-4 border-gray-300
          font-bold text-lg
          hover:border-primary hover:bg-blue-50
          transition-all duration-300
          flex items-center gap-2
          ${className}
        `}
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.02 }}
            >
                <span className="text-2xl">🌐</span>
                <span>{language === 'en' ? 'EN' : '中'}</span>
            </motion.button>
        )
    }

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <span className="text-2xl">🌐</span>
            <div className="flex bg-gray-200 rounded-2xl p-1">
                <motion.button
                    onClick={() => setLanguage('en')}
                    className={`
            min-h-[48px] px-4 rounded-xl font-bold
            transition-all duration-300
            ${language === 'en'
                            ? 'bg-primary text-white shadow-md'
                            : 'bg-transparent text-gray-600 hover:text-gray-800'
                        }
          `}
                    whileTap={{ scale: 0.95 }}
                >
                    {t('english')}
                </motion.button>
                <motion.button
                    onClick={() => setLanguage('zh')}
                    className={`
            min-h-[48px] px-4 rounded-xl font-bold
            transition-all duration-300
            ${language === 'zh'
                            ? 'bg-primary text-white shadow-md'
                            : 'bg-transparent text-gray-600 hover:text-gray-800'
                        }
          `}
                    whileTap={{ scale: 0.95 }}
                >
                    {t('chinese')}
                </motion.button>
            </div>
        </div>
    )
}

export default LanguageSwitch

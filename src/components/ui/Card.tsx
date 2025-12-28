import React from 'react'
import { motion } from 'framer-motion'

interface CardProps {
    children: React.ReactNode
    onClick?: () => void
    className?: string
    variant?: 'default' | 'lesson' | 'reward'
    locked?: boolean
    completed?: boolean
}

const Card: React.FC<CardProps> = ({
    children,
    onClick,
    className = '',
    variant = 'default',
    locked = false,
    completed = false,
}) => {
    const baseClasses = 'rounded-3xl p-6 shadow-xl transition-all duration-300'

    const variantClasses = {
        default: 'bg-white border-4 border-gray-200',
        lesson: 'bg-gradient-to-br from-blue-100 to-purple-100 border-4 border-blue-300',
        reward: 'bg-gradient-to-br from-yellow-100 to-orange-100 border-4 border-yellow-300',
    }

    const stateClasses = locked
        ? 'opacity-60 cursor-not-allowed'
        : onClick
            ? 'cursor-pointer hover:shadow-2xl active:scale-95'
            : ''

    const completedClasses = completed
        ? 'border-success border-4'
        : ''

    const handleClick = () => {
        if (!locked && onClick) {
            onClick()
        }
    }

    return (
        <motion.div
            className={`${baseClasses} ${variantClasses[variant]} ${stateClasses} ${completedClasses} ${className}`}
            onClick={handleClick}
            whileHover={!locked && onClick ? { scale: 1.05, y: -5 } : {}}
            whileTap={!locked && onClick ? { scale: 0.95 } : {}}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            {locked && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-3xl">
                    <span className="text-6xl">🔒</span>
                </div>
            )}
            {completed && (
                <div className="absolute top-2 right-2">
                    <span className="text-4xl">✓</span>
                </div>
            )}
            {children}
        </motion.div>
    )
}

export default Card

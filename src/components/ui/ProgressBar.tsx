import React from 'react'
import { motion } from 'framer-motion'

interface ProgressBarProps {
    current: number
    total: number
    showLabel?: boolean
    size?: 'small' | 'medium' | 'large'
    color?: 'primary' | 'secondary' | 'success'
    className?: string
}

const ProgressBar: React.FC<ProgressBarProps> = ({
    current,
    total,
    showLabel = true,
    size = 'medium',
    color = 'primary',
    className = '',
}) => {
    const percentage = Math.min((current / total) * 100, 100)

    const sizeClasses = {
        small: 'h-2',
        medium: 'h-4',
        large: 'h-6',
    }

    const colorClasses = {
        primary: 'bg-primary',
        secondary: 'bg-secondary',
        success: 'bg-success',
    }

    return (
        <div className={`w-full ${className}`}>
            {showLabel && (
                <div className="flex justify-between mb-2 text-sm font-semibold">
                    <span>进度</span>
                    <span>{current} / {total}</span>
                </div>
            )}
            <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${sizeClasses[size]}`}>
                <motion.div
                    className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full`}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                />
            </div>
        </div>
    )
}

export default ProgressBar

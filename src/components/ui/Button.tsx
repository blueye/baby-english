import React from 'react'
import { motion } from 'framer-motion'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'outline'
    size?: 'small' | 'medium' | 'large'
    fullWidth?: boolean
    icon?: React.ReactNode
}

const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    size = 'medium',
    fullWidth = false,
    icon,
    disabled = false,
    className = '',
    ...props
}) => {
    const baseClasses = 'rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 touch-manipulation'

    // Child-friendly sizes (≥56dp minimum height)
    const sizeClasses = {
        small: 'min-h-[56px] px-6 py-3 text-base',
        medium: 'min-h-[64px] px-8 py-4 text-lg',
        large: 'min-h-[72px] px-10 py-5 text-xl',
    }

    const variantClasses = {
        primary: 'bg-primary text-white hover:bg-primary-dark active:scale-95 shadow-lg',
        secondary: 'bg-secondary text-white hover:bg-secondary-dark active:scale-95 shadow-lg',
        success: 'bg-success text-white hover:bg-green-600 active:scale-95 shadow-lg',
        warning: 'bg-warning text-white hover:bg-orange-600 active:scale-95 shadow-lg',
        outline: 'bg-white border-4 border-primary text-primary hover:bg-primary hover:text-white active:scale-95',
    }

    const disabledClasses = disabled
        ? 'opacity-50 cursor-not-allowed'
        : 'cursor-pointer'

    const widthClass = fullWidth ? 'w-full' : ''

    return (
        <motion.button
            className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${disabledClasses} ${widthClass} ${className}`}
            disabled={disabled}
            whileTap={disabled ? {} : { scale: 0.95 }}
            whileHover={disabled ? {} : { scale: 1.02 }}
            {...props}
        >
            {icon && <span className="flex items-center">{icon}</span>}
            <span>{children}</span>
        </motion.button>
    )
}

export default Button

import { clsx } from 'clsx'
import { motion } from 'framer-motion'

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  className?: string
  icon?: React.ReactNode
}

export function Button({
  children, onClick, variant = 'primary', size = 'md', disabled, className, icon,
}: ButtonProps) {
  return (
    <motion.button
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-accent/50',
        disabled && 'opacity-40 cursor-not-allowed',
        // variants
        variant === 'primary' && 'bg-accent text-white hover:bg-accent-hover shadow-glow',
        variant === 'secondary' && 'bg-surface-2 text-white/80 hover:bg-surface-3 border border-white/10',
        variant === 'ghost' && 'bg-transparent text-white/60 hover:text-white hover:bg-white/5',
        variant === 'danger' && 'bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-500/20',
        // sizes
        size === 'sm' && 'px-3 py-1.5 text-xs',
        size === 'md' && 'px-4 py-2 text-sm',
        size === 'lg' && 'px-6 py-3 text-base',
        className,
      )}
    >
      {icon}
      {children}
    </motion.button>
  )
}

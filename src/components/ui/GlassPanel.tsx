import { motion } from 'framer-motion'
import { clsx } from 'clsx'

interface GlassPanelProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
  padding?: boolean
}

export function GlassPanel({ children, className, hover, onClick, padding = true }: GlassPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={clsx(
        'rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-[12px]',
        'shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_8px_32px_rgba(0,0,0,0.3)]',
        hover && 'cursor-pointer transition-all duration-200 hover:bg-white/[0.06] hover:border-accent/30',
        padding && 'p-4',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}

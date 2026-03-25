import { motion } from 'framer-motion'
import { useStore } from '@/store'

export function LoadingOverlay() {
  const { isGenerating, progress, currentEta } = useStore()

  if (!isGenerating) return null

  const pct = Math.round(progress * 100)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
            <motion.circle
              cx="48" cy="48" r="42" fill="none"
              stroke="#7c5cff" strokeWidth="4" strokeLinecap="round"
              strokeDasharray={264}
              animate={{ strokeDashoffset: 264 - (pct / 100) * 264 }}
              transition={{ duration: 0.3 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold text-white">{pct}%</span>
          </div>
        </div>
        <p className="text-sm text-white/60">
          Generating{pct > 0 ? ` — ETA: ${Math.round(currentEta)}s` : '...'}
        </p>
        <p className="text-xs text-white/30">CPU mode — this may take 2-5 minutes</p>
      </div>
    </motion.div>
  )
}

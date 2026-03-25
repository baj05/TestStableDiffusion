import { motion } from 'framer-motion'
import { X, Download, Copy } from 'lucide-react'
import { downloadImage } from '@/api/sdWebUI'
import type { GenerationResult } from '@/types/generation'
import { Button } from '@/components/ui/Button'

interface ImageModalProps {
  result: GenerationResult
  onClose: () => void
}

export function ImageModal({ result, onClose }: ImageModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-8"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl max-h-full flex flex-col gap-4"
      >
        <img
          src={result.imageUrl}
          alt=""
          className="max-h-[70vh] rounded-2xl object-contain border border-white/10"
        />

        <div className="flex items-center justify-between">
          <div className="text-xs text-white/40 space-y-0.5">
            <p>Seed: {result.seed} | {result.width}x{result.height} | Steps: {result.steps} | CFG: {result.cfg_scale}</p>
            <p className="text-white/25 max-w-lg truncate">{result.prompt}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" onClick={() => navigator.clipboard.writeText(result.prompt)} icon={<Copy size={12} />}>
              Copy Prompt
            </Button>
            <Button size="sm" variant="secondary" onClick={() => downloadImage(result.imageUrl, `gen_${result.seed}.png`)} icon={<Download size={12} />}>
              Download
            </Button>
          </div>
        </div>

        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 p-2 rounded-full bg-surface-2 border border-white/10 text-white/60 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      </motion.div>
    </motion.div>
  )
}

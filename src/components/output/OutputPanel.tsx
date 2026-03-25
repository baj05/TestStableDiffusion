import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store'
import { ImageCard } from './ImageCard'
import { ImageModal } from './ImageModal'
import { ImagePlus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function OutputPanel() {
  const { results, clearResults, imageModalId, setImageModal } = useStore()
  const modalImage = results.find(r => r.id === imageModalId)

  if (results.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-surface-2 flex items-center justify-center mx-auto">
            <ImagePlus size={24} className="text-white/20" />
          </div>
          <p className="text-sm text-white/30">No images generated yet</p>
          <p className="text-xs text-white/15">Build a prompt and click Generate</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white/70">{results.length} Generated</h3>
        <Button size="sm" variant="ghost" onClick={clearResults} icon={<Trash2 size={12} />}>
          Clear All
        </Button>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 overflow-y-auto">
        <AnimatePresence mode="popLayout">
          {results.map((result, i) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05 }}
            >
              <ImageCard result={result} onClick={() => setImageModal(result.id)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Full screen modal */}
      <AnimatePresence>
        {modalImage && (
          <ImageModal result={modalImage} onClose={() => setImageModal(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Plus } from 'lucide-react'
import { useStore } from '@/store'
import { TAG_DATABASE, CATEGORY_LABELS } from '@/lib/tagDatabase'
import type { TagCategory as TCat } from '@/types/prompt'
import { clsx } from 'clsx'

interface TagCategoryProps {
  category: TCat
}

export function TagCategory({ category }: TagCategoryProps) {
  const [expanded, setExpanded] = useState(false)
  const { tags, addTag } = useStore()
  const presets = TAG_DATABASE[category]
  const activeTags = tags.filter(t => t.category === category)
  const activeLabels = new Set(activeTags.map(t => t.label))

  return (
    <div className="space-y-2">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-white/40 hover:text-white/60 transition-colors"
      >
        <span>{CATEGORY_LABELS[category]} ({activeTags.length})</span>
        <ChevronDown size={14} className={clsx('transition-transform', expanded && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap gap-1.5 pb-2">
              {presets.map((preset) => {
                const isActive = activeLabels.has(preset.label)
                return (
                  <button
                    key={preset.label}
                    onClick={() => {
                      if (!isActive) addTag(preset.label, preset.weight, category)
                    }}
                    disabled={isActive}
                    className={clsx(
                      'inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] transition-all duration-200 border',
                      isActive
                        ? 'bg-accent/15 border-accent/30 text-accent cursor-default'
                        : 'bg-surface-2 border-white/5 text-white/50 hover:text-white/80 hover:border-white/15 hover:bg-surface-3',
                    )}
                  >
                    {!isActive && <Plus size={10} />}
                    {preset.label}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

import { X } from 'lucide-react'
import { clsx } from 'clsx'
import type { Tag } from '@/types/prompt'

interface TagChipProps {
  tag: Tag
  onRemove: () => void
  onWeightChange: (weight: number) => void
}

const CATEGORY_COLORS: Record<string, string> = {
  subject: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  style: 'border-purple-500/30 bg-purple-500/10 text-purple-300',
  lighting: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-300',
  composition: 'border-green-500/30 bg-green-500/10 text-green-300',
  mood: 'border-pink-500/30 bg-pink-500/10 text-pink-300',
}

export function TagChip({ tag, onRemove, onWeightChange }: TagChipProps) {
  return (
    <div
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium',
        'group hover:border-white/20 transition-all duration-200 animate-[fadeIn_0.2s_ease-out]',
        CATEGORY_COLORS[tag.category] || 'border-white/10 bg-white/5 text-white/70',
      )}
    >
      <span className="truncate max-w-[120px]">{tag.label}</span>
      {tag.weight !== 1.0 && (
        <span className="text-[9px] opacity-60 tabular-nums">:{tag.weight.toFixed(1)}</span>
      )}
      <input
        type="range"
        min={0.5}
        max={1.8}
        step={0.1}
        value={tag.weight}
        onChange={(e) => onWeightChange(Number(e.target.value))}
        className="w-10 h-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer accent-accent"
        title={`Weight: ${tag.weight}`}
      />
      <button
        onClick={(e) => { e.stopPropagation(); onRemove() }}
        className="text-white/30 hover:text-white/80 transition-colors"
      >
        <X size={12} />
      </button>
    </div>
  )
}

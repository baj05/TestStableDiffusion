import { useRef } from 'react'
import { useStore } from '@/store'
import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Plus, RotateCcw, Trash2, Image, Type, FileText, Star, Move } from 'lucide-react'
import type { BlockType, LayoutBlock } from '@/types/layout'
import { clsx } from 'clsx'

const BLOCK_OPTIONS: { type: BlockType; label: string; icon: React.ReactNode }[] = [
  { type: 'logo', label: 'Logo', icon: <Star size={12} /> },
  { type: 'heading', label: 'Heading', icon: <Type size={12} /> },
  { type: 'body', label: 'Body', icon: <FileText size={12} /> },
  { type: 'image', label: 'Image', icon: <Image size={12} /> },
]

const BLOCK_COLORS: Record<string, string> = {
  logo: 'bg-accent/20 border-accent/40',
  heading: 'bg-blue-500/20 border-blue-500/40',
  body: 'bg-white/10 border-white/20',
  image: 'bg-emerald-500/15 border-emerald-500/30',
  icon: 'bg-yellow-500/20 border-yellow-500/40',
}

function DraggableBlock({ block }: { block: LayoutBlock }) {
  const { updateBlock, selectBlock, selectedBlockId, removeBlock } = useStore()
  const canvasRef = useRef<HTMLDivElement | null>(null)
  const dragStart = useRef<{ x: number; y: number; bx: number; by: number } | null>(null)
  const isSelected = selectedBlockId === block.id

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    selectBlock(block.id)
    const canvas = (e.currentTarget as HTMLElement).parentElement!
    const rect = canvas.getBoundingClientRect()
    dragStart.current = { x: e.clientX, y: e.clientY, bx: block.x, by: block.y }

    const handleMove = (ev: MouseEvent) => {
      if (!dragStart.current) return
      const dx = ((ev.clientX - dragStart.current.x) / rect.width) * 100
      const dy = ((ev.clientY - dragStart.current.y) / rect.height) * 100
      updateBlock(block.id, {
        x: Math.max(0, Math.min(100 - block.width, dragStart.current.bx + dx)),
        y: Math.max(0, Math.min(100 - block.height, dragStart.current.by + dy)),
      })
    }

    const handleUp = () => {
      dragStart.current = null
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseup', handleUp)
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseup', handleUp)
  }

  return (
    <div
      onMouseDown={handleMouseDown}
      className={clsx(
        'absolute border-2 border-dashed rounded-lg flex items-center justify-center cursor-move transition-shadow',
        BLOCK_COLORS[block.type],
        isSelected && 'ring-2 ring-accent shadow-glow',
      )}
      style={{
        left: `${block.x}%`,
        top: `${block.y}%`,
        width: `${block.width}%`,
        height: `${block.height}%`,
      }}
    >
      <div className="flex items-center gap-1 text-[9px] text-white/40 select-none">
        <Move size={8} />
        {block.label}
      </div>
      {isSelected && (
        <button
          onClick={(e) => { e.stopPropagation(); removeBlock(block.id) }}
          className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center text-[8px]"
        >
          <Trash2 size={8} />
        </button>
      )}
    </div>
  )
}

export function LayoutComposer() {
  const { blocks, addBlock, resetLayout, selectBlock } = useStore()

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white/90">Layout Composer</h2>
          <p className="text-xs text-white/40 mt-1">Drag blocks to compose your layout</p>
        </div>
        <Button size="sm" variant="ghost" onClick={resetLayout} icon={<RotateCcw size={12} />}>
          Reset
        </Button>
      </div>

      {/* Add block toolbar */}
      <div className="flex flex-wrap gap-2">
        {BLOCK_OPTIONS.map(opt => (
          <Button key={opt.type} size="sm" variant="secondary" onClick={() => addBlock(opt.type)} icon={opt.icon}>
            {opt.label}
          </Button>
        ))}
      </div>

      {/* Canvas */}
      <div
        className="relative w-full aspect-[4/3] rounded-2xl border border-white/[0.06] bg-surface-0 overflow-hidden"
        onClick={() => selectBlock(null)}
      >
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '10% 10%',
          }}
        />

        {blocks.map((block) => (
          <DraggableBlock key={block.id} block={block} />
        ))}
      </div>
    </div>
  )
}

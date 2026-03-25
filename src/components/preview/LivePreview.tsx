import { useStore } from '@/store'
import { clsx } from 'clsx'
import type { LayoutBlock } from '@/types/layout'

const BLOCK_STYLES: Record<string, string> = {
  logo: 'bg-accent/20 border-accent/30 rounded-lg',
  heading: 'bg-blue-500/15 border-blue-500/25 rounded-md',
  body: 'bg-white/5 border-white/10 rounded-md',
  image: 'bg-emerald-500/10 border-emerald-500/20 rounded-lg',
  icon: 'bg-yellow-500/15 border-yellow-500/25 rounded-full',
}

const BLOCK_LABELS: Record<string, string> = {
  logo: 'LOGO',
  heading: 'Heading Text',
  body: 'Body text goes here...',
  image: 'Image Area',
  icon: 'Icon',
}

function PreviewBlock({ block }: { block: LayoutBlock }) {
  return (
    <div
      className={clsx(
        'absolute border flex items-center justify-center transition-all duration-300',
        BLOCK_STYLES[block.type],
      )}
      style={{
        left: `${block.x}%`,
        top: `${block.y}%`,
        width: `${block.width}%`,
        height: `${block.height}%`,
      }}
    >
      <span className={clsx(
        'text-center leading-tight',
        block.type === 'logo' ? 'text-[10px] font-bold text-accent/60' :
        block.type === 'heading' ? 'text-[9px] font-semibold text-blue-300/50' :
        block.type === 'image' ? 'text-[9px] text-emerald-300/40' :
        'text-[8px] text-white/20',
      )}>
        {block.label || BLOCK_LABELS[block.type]}
      </span>

      {/* Crosshatch for image blocks */}
      {block.type === 'image' && (
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 4px, currentColor 4px, currentColor 5px)',
          }}
        />
      )}
    </div>
  )
}

export function LivePreview() {
  const { blocks, tags } = useStore()

  // Adjust layout hints based on tags
  const hasSymmetry = tags.some(t => t.label.includes('symmetr') || t.label.includes('centered'))
  const hasCloseUp = tags.some(t => t.label.includes('close-up') || t.label.includes('macro'))

  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-lg font-semibold text-white/90">Layout Preview</h2>
        <p className="text-xs text-white/40 mt-1">Wireframe preview of your composition</p>
      </div>

      <div className={clsx(
        'relative w-full aspect-square rounded-2xl border border-white/[0.06] bg-surface-0 overflow-hidden',
        hasSymmetry && 'flex items-center justify-center',
      )}>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '10% 10%',
          }}
        />

        {/* Layout blocks */}
        {blocks.map((block) => (
          <PreviewBlock
            key={block.id}
            block={hasCloseUp && block.type === 'image'
              ? { ...block, x: 5, y: 5, width: 90, height: 90 }
              : block
            }
          />
        ))}

        {/* Center guides when symmetrical */}
        {hasSymmetry && (
          <>
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-accent/10" />
            <div className="absolute top-1/2 left-0 right-0 h-px bg-accent/10" />
          </>
        )}
      </div>
    </div>
  )
}

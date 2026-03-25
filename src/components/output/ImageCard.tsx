import { Download, Maximize2, RefreshCw, Copy } from 'lucide-react'
import { downloadImage } from '@/api/sdWebUI'
import type { GenerationResult } from '@/types/generation'

interface ImageCardProps {
  result: GenerationResult
  onClick: () => void
}

export function ImageCard({ result, onClick }: ImageCardProps) {
  return (
    <div className="group relative rounded-xl overflow-hidden border border-white/[0.06] bg-surface-1 hover:border-accent/30 transition-all duration-200">
      <img
        src={result.imageUrl}
        alt={result.prompt.slice(0, 50)}
        className="w-full aspect-square object-cover cursor-pointer"
        onClick={onClick}
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />

      {/* Actions */}
      <div className="absolute bottom-0 left-0 right-0 p-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={onClick}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
          title="View full size"
        >
          <Maximize2 size={12} />
        </button>
        <button
          onClick={() => downloadImage(result.imageUrl, `gen_${result.seed}.png`)}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
          title="Download"
        >
          <Download size={12} />
        </button>
        <button
          onClick={() => navigator.clipboard.writeText(result.prompt)}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
          title="Copy prompt"
        >
          <Copy size={12} />
        </button>

        <span className="ml-auto text-[9px] text-white/40 tabular-nums">
          seed:{result.seed}
        </span>
      </div>
    </div>
  )
}

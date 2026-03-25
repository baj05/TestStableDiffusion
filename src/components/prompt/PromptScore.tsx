import { useStore } from '@/store'
import { scorePrompt } from '@/lib/promptScorer'
import { ProgressRing } from '@/components/ui/ProgressRing'

export function PromptScore() {
  const { tags, customText, negativePrompt } = useStore()
  const score = scorePrompt(tags, customText, negativePrompt)

  if (tags.length === 0 && !customText) return null

  return (
    <div className="space-y-2">
      <p className="text-xs text-white/40 uppercase tracking-wider">Prompt Intelligence</p>
      <div className="flex items-center justify-around py-2">
        <ProgressRing value={score.clarity} label="Clarity" color="#3b82f6" />
        <ProgressRing value={score.styleDepth} label="Style" color="#a855f7" />
        <ProgressRing value={score.detailRichness} label="Detail" color="#22c55e" />
      </div>
    </div>
  )
}

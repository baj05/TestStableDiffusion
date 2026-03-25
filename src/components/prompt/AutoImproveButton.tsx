import { useStore } from '@/store'
import { analyzeAndImprove } from '@/lib/promptImprover'
import { Button } from '@/components/ui/Button'
import { Sparkles } from 'lucide-react'

export function AutoImproveButton() {
  const { tags, customText, negativePrompt, addTag, setNegativePrompt } = useStore()

  const improvements = analyzeAndImprove(tags, customText, negativePrompt)

  if (improvements.length === 0) return null

  const apply = () => {
    for (const imp of improvements) {
      if (imp.tag) {
        addTag(imp.tag.label, imp.tag.weight, imp.tag.category)
      }
      if (imp.negative) {
        setNegativePrompt(imp.negative)
      }
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-xs text-white/40">
          {improvements.length} improvement{improvements.length > 1 ? 's' : ''} available
        </p>
        <Button size="sm" variant="secondary" onClick={apply} icon={<Sparkles size={12} />}>
          Auto Improve
        </Button>
      </div>
      <ul className="space-y-1">
        {improvements.map((imp, i) => (
          <li key={i} className="text-[11px] text-white/30 flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-accent/60" />
            {imp.description}
          </li>
        ))}
      </ul>
    </div>
  )
}

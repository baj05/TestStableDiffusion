import { useStore } from '@/store'
import { TagChip } from './TagChip'
import { TagCategory } from './TagCategory'
import { Slider } from '@/components/ui/Slider'
import { PromptScore } from './PromptScore'
import { AutoImproveButton } from './AutoImproveButton'
import { compileTags, applyStylePrefix, strengthToCfgScale, strengthToSteps, strengthToSampler } from '@/lib/promptCompiler'
import { STYLE_PRESETS } from '@/store/styleSlice'
import type { TagCategory as TCat } from '@/types/prompt'
import { Wand2 } from 'lucide-react'

const CATEGORIES: TCat[] = ['subject', 'style', 'lighting', 'composition', 'mood']

export function PromptBuilder() {
  const {
    tags, customText, negativePrompt, strengths,
    removeTag, updateTagWeight, setCustomText, setNegativePrompt, setStrength,
    selectedStyle,
  } = useStore()

  const preset = STYLE_PRESETS.find(s => s.id === selectedStyle)
  const basePrompt = compileTags(tags, customText)
  const finalPrompt = preset
    ? applyStylePrefix(basePrompt, preset.promptPrefix, preset.promptSuffix)
    : basePrompt

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-white/90">Build Your Prompt</h2>
        <p className="text-xs text-white/40 mt-1">Add tags, customize weights, and fine-tune your prompt</p>
      </div>

      {/* Active tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <TagChip
              key={tag.id}
              tag={tag}
              onRemove={() => removeTag(tag.id)}
              onWeightChange={(w) => updateTagWeight(tag.id, w)}
            />
          ))}
        </div>
      )}

      {/* Tag categories */}
      <div className="space-y-3">
        {CATEGORIES.map((cat) => (
          <TagCategory key={cat} category={cat} />
        ))}
      </div>

      {/* Custom text */}
      <div className="space-y-1.5">
        <label className="text-xs text-white/40 uppercase tracking-wider">Custom Prompt Text</label>
        <textarea
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="Add any additional details..."
          rows={2}
          className="w-full bg-surface-2 border border-white/[0.06] rounded-xl px-3 py-2 text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:border-accent/40 resize-none"
        />
      </div>

      {/* Negative prompt */}
      <div className="space-y-1.5">
        <label className="text-xs text-white/40 uppercase tracking-wider">Negative Prompt</label>
        <textarea
          value={negativePrompt}
          onChange={(e) => setNegativePrompt(e.target.value)}
          placeholder="What to avoid..."
          rows={2}
          className="w-full bg-surface-2 border border-white/[0.06] rounded-xl px-3 py-2 text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:border-accent/40 resize-none"
        />
      </div>

      {/* Strength sliders */}
      <div className="space-y-3">
        <p className="text-xs text-white/40 uppercase tracking-wider">Generation Settings</p>
        <Slider label="Creativity" value={strengths.creativity} onChange={(v) => setStrength('creativity', v)} />
        <Slider label="Realism" value={strengths.realism} onChange={(v) => setStrength('realism', v)} />
        <Slider label="Detail" value={strengths.detail} onChange={(v) => setStrength('detail', v)} />
        <div className="flex items-center gap-3 text-[10px] text-white/30 pt-1">
          <span>CFG: {strengthToCfgScale(strengths.creativity).toFixed(1)}</span>
          <span>Steps: {strengthToSteps(strengths.detail)}</span>
          <span>Sampler: {strengthToSampler(strengths.realism)}</span>
        </div>
      </div>

      {/* Score + Auto Improve */}
      <PromptScore />
      <AutoImproveButton />

      {/* Compiled preview */}
      {finalPrompt && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-white/40 uppercase tracking-wider">
            <Wand2 size={10} />
            <span>Compiled Prompt</span>
          </div>
          <div className="bg-surface-2 rounded-xl px-3 py-2 text-xs text-white/50 leading-relaxed border border-white/[0.04] max-h-24 overflow-y-auto">
            {finalPrompt}
          </div>
        </div>
      )}
    </div>
  )
}

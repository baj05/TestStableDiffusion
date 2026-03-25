import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/store'
import { VARIATIONS, generateVariations } from '@/lib/promptVariations'
import { compileTags, applyStylePrefix } from '@/lib/promptCompiler'
import { STYLE_PRESETS } from '@/store/styleSlice'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Button } from '@/components/ui/Button'
import { Layers, Zap } from 'lucide-react'
import * as sdApi from '@/api/sdWebUI'

export function VariationsEngine() {
  const { tags, customText, selectedStyle, strengths, negativePrompt, addResult, setGenerating, setProgress } = useStore()
  const [generating, setLocalGenerating] = useState<string | null>(null)

  const preset = STYLE_PRESETS.find(s => s.id === selectedStyle)
  const basePrompt = compileTags(tags, customText)
  const styledPrompt = preset ? applyStylePrefix(basePrompt, preset.promptPrefix, preset.promptSuffix) : basePrompt

  const variations = generateVariations(styledPrompt)

  if (!basePrompt) {
    return (
      <div className="text-center py-8">
        <Layers size={24} className="mx-auto text-white/15 mb-2" />
        <p className="text-xs text-white/30">Add tags to see prompt variations</p>
      </div>
    )
  }

  const generateOne = async (prompt: string, name: string) => {
    setLocalGenerating(name)
    setGenerating(true)
    try {
      const result = await sdApi.txt2img({
        prompt,
        negative_prompt: negativePrompt,
        width: 512,
        height: 512,
        steps: 20,
        cfg_scale: 7,
        sampler_name: 'Euler a',
        seed: -1,
        batch_size: 1,
      })
      if (result.images?.[0]) {
        const info = JSON.parse(result.info || '{}')
        addResult({
          id: `var_${Date.now()}_${name}`,
          prompt,
          imageUrl: sdApi.base64ToBlobUrl(result.images[0]),
          seed: info.seed ?? -1,
          width: 512,
          height: 512,
          steps: 20,
          cfg_scale: 7,
          timestamp: Date.now(),
        })
      }
    } catch (e) {
      console.error('Generation failed:', e)
    } finally {
      setLocalGenerating(null)
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-white/90">Prompt Variations</h2>
        <p className="text-xs text-white/40 mt-1">Auto-generated style variants of your prompt</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {variations.map((v, i) => (
          <motion.div
            key={v.name}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <GlassPanel className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: v.color }} />
                  <span className="text-sm font-medium text-white/80">{v.name}</span>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => generateOne(v.prompt, v.name)}
                  disabled={generating === v.name}
                  icon={<Zap size={10} />}
                >
                  {generating === v.name ? 'Generating...' : 'Generate'}
                </Button>
              </div>
              <p className="text-[11px] text-white/30 leading-relaxed line-clamp-2">{v.prompt}</p>
            </GlassPanel>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

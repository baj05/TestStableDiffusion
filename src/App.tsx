import { useEffect, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '@/store'
import { Sidebar } from '@/components/layout/Sidebar'
import { StyleSelector } from '@/components/style/StyleSelector'
import { PromptBuilder } from '@/components/prompt/PromptBuilder'
import { LivePreview } from '@/components/preview/LivePreview'
import { LayoutComposer } from '@/components/composer/LayoutComposer'
import { TypographyPanel } from '@/components/typography/TypographyPanel'
import { OutputPanel } from '@/components/output/OutputPanel'
import { VariationsEngine } from '@/components/variations/VariationsEngine'
import { LoadingOverlay } from '@/components/ui/LoadingOverlay'
import { Button } from '@/components/ui/Button'
import { STYLE_PRESETS } from '@/store/styleSlice'
import { compileTags, applyStylePrefix, strengthToCfgScale, strengthToSteps, strengthToSampler } from '@/lib/promptCompiler'
import * as sdApi from '@/api/sdWebUI'
import { Zap, StopCircle } from 'lucide-react'

function StepContent({ step }: { step: string }) {
  if (step === 'style') return <StyleSelector />
  if (step === 'prompt') return <PromptBuilder />
  if (step === 'preview') return (
    <div className="space-y-6">
      <LivePreview />
      <TypographyPanel />
    </div>
  )
  if (step === 'generate') return <VariationsEngine />
  if (step === 'refine') return <VariationsEngine />
  return null
}

export default function App() {
  const {
    tags, customText, negativePrompt, strengths, selectedStyle,
    isGenerating, setGenerating, setProgress, addResult,
    setSDStatus, activeStep, setActiveStep, setImageModal,
  } = useStore()
  const progressInterval = useRef<ReturnType<typeof setInterval>>()

  // Check SD status on mount
  useEffect(() => {
    const check = async () => {
      const status = await sdApi.checkStatus()
      setSDStatus(status.online, status.model)
    }
    check()
    const interval = setInterval(check, 30000)
    return () => clearInterval(interval)
  }, [setSDStatus])

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault()
        if (!isGenerating) handleGenerate()
      }
      if (e.key === 'Escape') {
        setImageModal(null)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  })

  const handleGenerate = useCallback(async () => {
    const preset = STYLE_PRESETS.find(s => s.id === selectedStyle)
    const basePrompt = compileTags(tags, customText)
    if (!basePrompt && !customText) return

    const finalPrompt = preset
      ? applyStylePrefix(basePrompt, preset.promptPrefix, preset.promptSuffix)
      : basePrompt

    const finalNegative = preset?.negativeAdditions
      ? `${negativePrompt}, ${preset.negativeAdditions}`
      : negativePrompt

    const cfgScale = preset?.cfgOverride ?? strengthToCfgScale(strengths.creativity)
    const steps = strengthToSteps(strengths.detail)
    const sampler = preset?.samplerOverride ?? strengthToSampler(strengths.realism)

    setGenerating(true)

    // Poll progress
    progressInterval.current = setInterval(async () => {
      try {
        const prog = await sdApi.getProgress()
        setProgress(prog.progress, prog.eta_relative)
      } catch { /* ignore */ }
    }, 1000)

    try {
      const result = await sdApi.txt2img({
        prompt: finalPrompt,
        negative_prompt: finalNegative,
        width: 512,
        height: 512,
        steps,
        cfg_scale: cfgScale,
        sampler_name: sampler,
        seed: -1,
        batch_size: 1,
      })

      if (result.images?.[0]) {
        const info = JSON.parse(result.info || '{}')
        addResult({
          id: `gen_${Date.now()}`,
          prompt: finalPrompt,
          imageUrl: sdApi.base64ToBlobUrl(result.images[0]),
          seed: info.seed ?? -1,
          width: 512,
          height: 512,
          steps,
          cfg_scale: cfgScale,
          timestamp: Date.now(),
        })
        // Auto switch to refine step after generation
        if (activeStep === 'generate') {
          setActiveStep('refine')
        }
      }
    } catch (e) {
      console.error('Generation failed:', e)
      alert(`Generation failed: ${e instanceof Error ? e.message : 'Unknown error'}`)
    } finally {
      clearInterval(progressInterval.current)
      setGenerating(false)
      setProgress(0, 0)
    }
  }, [tags, customText, negativePrompt, strengths, selectedStyle, activeStep])

  const handleCancel = async () => {
    try {
      await sdApi.interrupt()
    } catch { /* ignore */ }
    clearInterval(progressInterval.current)
    setGenerating(false)
    setProgress(0, 0)
  }

  return (
    <div className="flex h-screen bg-surface-0">
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 flex">
        {/* Left panel: step content */}
        <div className="w-[380px] xl:w-[420px] border-r border-white/[0.06] bg-surface-1/40 overflow-y-auto">
          <div className="p-5">
            <StepContent step={activeStep} />

            {/* Generate button (always visible) */}
            <div className="mt-6 pt-4 border-t border-white/[0.06]">
              {isGenerating ? (
                <Button variant="danger" size="lg" className="w-full" onClick={handleCancel} icon={<StopCircle size={16} />}>
                  Cancel Generation
                </Button>
              ) : (
                <Button variant="primary" size="lg" className="w-full" onClick={handleGenerate} icon={<Zap size={16} />}>
                  Generate Image
                </Button>
              )}
              <p className="text-[10px] text-white/20 text-center mt-2">Ctrl+Enter</p>
            </div>
          </div>
        </div>

        {/* Right panel: output + layout composer */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top: Layout composer (when on preview step) */}
          {activeStep === 'preview' && (
            <div className="border-b border-white/[0.06] p-5 overflow-y-auto max-h-[50%]">
              <LayoutComposer />
            </div>
          )}

          {/* Output grid */}
          <div className="flex-1 p-5 overflow-y-auto">
            <OutputPanel />
          </div>
        </div>
      </div>

      {/* Loading overlay */}
      <AnimatePresence>
        {isGenerating && <LoadingOverlay />}
      </AnimatePresence>
    </div>
  )
}

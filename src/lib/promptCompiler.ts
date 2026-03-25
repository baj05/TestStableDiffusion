import type { Tag, PromptStrengths } from '@/types/prompt'

const CATEGORY_ORDER = ['subject', 'style', 'lighting', 'composition', 'mood'] as const

export function compileTags(tags: Tag[], customText: string): string {
  const sorted = [...tags].sort((a, b) => {
    const ai = CATEGORY_ORDER.indexOf(a.category as any)
    const bi = CATEGORY_ORDER.indexOf(b.category as any)
    return ai - bi
  })

  const parts: string[] = []

  for (const tag of sorted) {
    if (tag.weight !== 1.0) {
      parts.push(`(${tag.label}:${tag.weight.toFixed(1)})`)
    } else {
      parts.push(tag.label)
    }
  }

  if (customText.trim()) {
    parts.push(customText.trim())
  }

  return parts.join(', ')
}

export function applyStylePrefix(prompt: string, prefix: string, suffix: string): string {
  const parts: string[] = []
  if (prefix) parts.push(prefix)
  if (prompt) parts.push(prompt)
  if (suffix) parts.push(suffix)
  return parts.join(', ')
}

export function strengthToCfgScale(creativity: number): number {
  // High creativity = low CFG (more freedom), Low creativity = high CFG (strict)
  return 15 - (creativity / 100) * 10 // Range: 5 to 15
}

export function strengthToSteps(detail: number): number {
  // CPU optimized: 15-35 range
  return Math.round(15 + (detail / 100) * 20)
}

export function strengthToSampler(realism: number): string {
  if (realism > 70) return 'DPM++ 2M Karras'
  if (realism > 40) return 'Euler a'
  return 'Euler'
}

import type { Tag, TagCategory } from '@/types/prompt'

interface Improvement {
  type: 'add_tag' | 'add_negative' | 'add_quality'
  description: string
  tag?: { label: string; weight: number; category: TagCategory }
  negative?: string
}

export function analyzeAndImprove(
  tags: Tag[],
  customText: string,
  negativePrompt: string
): Improvement[] {
  const improvements: Improvement[] = []
  const categories = new Set(tags.map(t => t.category))

  if (!categories.has('lighting')) {
    improvements.push({
      type: 'add_tag',
      description: 'Add lighting for better image quality',
      tag: { label: 'professional lighting', weight: 1.0, category: 'lighting' },
    })
  }

  if (!categories.has('composition')) {
    improvements.push({
      type: 'add_tag',
      description: 'Add composition for better framing',
      tag: { label: 'well-composed', weight: 1.0, category: 'composition' },
    })
  }

  if (!categories.has('mood') && !categories.has('style')) {
    improvements.push({
      type: 'add_tag',
      description: 'Add style for distinctive look',
      tag: { label: 'high quality, detailed', weight: 1.1, category: 'style' },
    })
  }

  const hasQuality = tags.some(t =>
    t.label.includes('quality') || t.label.includes('detailed') || t.label.includes('8k')
  ) || customText.includes('quality') || customText.includes('detailed')

  if (!hasQuality) {
    improvements.push({
      type: 'add_quality',
      description: 'Add quality boosters for sharper output',
      tag: { label: 'masterpiece, best quality, highly detailed', weight: 1.2, category: 'style' },
    })
  }

  if (negativePrompt.length < 15) {
    improvements.push({
      type: 'add_negative',
      description: 'Add negative prompt to avoid common artifacts',
      negative: 'blurry, low quality, worst quality, deformed, ugly, distorted, pixelated, bad anatomy, bad hands, watermark, text',
    })
  }

  return improvements
}

export function autoImprovePrompt(prompt: string): string {
  if (prompt.length < 20) {
    return `${prompt}, high quality, detailed, professional, well-composed, good lighting, masterpiece`
  }

  const additions: string[] = []
  if (!prompt.includes('quality')) additions.push('high quality')
  if (!prompt.includes('detail')) additions.push('highly detailed')
  if (!prompt.includes('light')) additions.push('professional lighting')

  if (additions.length > 0) {
    return `${prompt}, ${additions.join(', ')}`
  }
  return prompt
}

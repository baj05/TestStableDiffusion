import type { Tag, PromptScore } from '@/types/prompt'

export function scorePrompt(tags: Tag[], customText: string, negativePrompt: string): PromptScore {
  const subjectTags = tags.filter(t => t.category === 'subject')
  const styleTags = tags.filter(t => t.category === 'style')
  const lightingTags = tags.filter(t => t.category === 'lighting')
  const compositionTags = tags.filter(t => t.category === 'composition')
  const moodTags = tags.filter(t => t.category === 'mood')

  // Clarity: subject specificity
  const clarity = Math.min(100,
    subjectTags.length * 25 +
    (negativePrompt.length > 10 ? 10 : 0) +
    (customText.length > 5 ? Math.min(20, customText.length * 0.5) : 0) +
    (compositionTags.length > 0 ? 15 : 0)
  )

  // Style Depth: style, lighting, mood coverage
  const styleCount = styleTags.length + lightingTags.length + moodTags.length
  const styleDepth = Math.min(100, (styleCount / 6) * 100)

  // Detail Richness: total tags + weight diversity
  const totalTags = tags.length
  const avgWeight = tags.length > 0 ? tags.reduce((s, t) => s + t.weight, 0) / tags.length : 1.0
  const detailRichness = Math.min(100,
    (totalTags / 10) * 60 +
    (compositionTags.length > 0 ? 20 : 0) +
    (avgWeight > 1.0 ? 20 : 0)
  )

  return {
    clarity: Math.round(clarity),
    styleDepth: Math.round(styleDepth),
    detailRichness: Math.round(detailRichness),
  }
}

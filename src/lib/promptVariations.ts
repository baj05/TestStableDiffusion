export interface PromptVariation {
  id: string
  name: string
  description: string
  color: string
  transform: (prompt: string) => string
}

export const VARIATIONS: PromptVariation[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean, simple, whitespace-focused',
    color: '#94a3b8',
    transform: (prompt) => {
      const stripped = prompt
        .replace(/\b(ultra|extreme|hyper|very|highly)\b/gi, '')
        .replace(/,\s*,/g, ',')
        .trim()
      return `${stripped}, minimalist, clean lines, simple composition, whitespace, flat design, monochrome palette`
    },
  },
  {
    id: 'futuristic',
    name: 'Futuristic',
    description: 'Neon, holographic, cyberpunk',
    color: '#06b6d4',
    transform: (prompt) => {
      return `${prompt}, futuristic, neon glow, holographic, cyberpunk aesthetic, advanced technology, sci-fi, chrome, digital, high-tech`
    },
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'Premium, elegant, gold accents',
    color: '#f59e0b',
    transform: (prompt) => {
      return `${prompt}, ultra premium, luxurious, gold accents, elegant, sophisticated, high-end, rich textures, refined, opulent`
    },
  },
  {
    id: 'vibrant',
    name: 'Vibrant',
    description: 'Bright colors, dynamic energy',
    color: '#ef4444',
    transform: (prompt) => {
      return `${prompt}, vibrant colors, bright, saturated, energetic, dynamic lighting, vivid, colorful, eye-catching, bold`
    },
  },
]

export function generateVariations(basePrompt: string): { name: string; prompt: string; color: string }[] {
  return VARIATIONS.map(v => ({
    name: v.name,
    prompt: v.transform(basePrompt),
    color: v.color,
  }))
}

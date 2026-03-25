import type { StateCreator } from 'zustand'

export interface StylePreset {
  id: string
  name: string
  description: string
  icon: string
  promptPrefix: string
  promptSuffix: string
  negativeAdditions: string
  cfgOverride?: number
  samplerOverride?: string
  gradient: string
}

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'midjourney',
    name: 'Midjourney',
    description: 'Artistic, dreamlike, highly detailed',
    icon: 'Sparkles',
    promptPrefix: 'trending on artstation, award winning',
    promptSuffix: 'intricate details, dramatic composition, 8k resolution',
    negativeAdditions: 'blurry, oversaturated',
    cfgOverride: 7,
    gradient: 'from-purple-600 to-blue-600',
  },
  {
    id: 'photorealistic',
    name: 'Photorealistic',
    description: 'Camera-quality, natural, lifelike',
    icon: 'Camera',
    promptPrefix: 'photorealistic, DSLR photo, raw photo',
    promptSuffix: 'natural lighting, sharp focus, film grain, 35mm',
    negativeAdditions: 'cartoon, illustration, painting, drawing',
    cfgOverride: 9,
    samplerOverride: 'DPM++ 2M Karras',
    gradient: 'from-emerald-600 to-teal-600',
  },
  {
    id: '3d-render',
    name: '3D Render',
    description: 'Clean 3D, octane render style',
    icon: 'Box',
    promptPrefix: '3D render, octane render, Blender',
    promptSuffix: 'clean geometry, subsurface scattering, global illumination, smooth',
    negativeAdditions: 'flat, 2D, sketch',
    cfgOverride: 8,
    gradient: 'from-orange-600 to-red-600',
  },
  {
    id: 'minimal-brand',
    name: 'Minimal Branding',
    description: 'Clean, modern, brand-ready',
    icon: 'Minus',
    promptPrefix: 'minimal, clean design, modern branding',
    promptSuffix: 'balanced composition, professional, vector-like, white space',
    negativeAdditions: 'cluttered, messy, noisy, complex',
    cfgOverride: 10,
    gradient: 'from-slate-600 to-zinc-600',
  },
  {
    id: 'indian-heritage',
    name: 'Indian Heritage',
    description: 'Rich cultural aesthetics, ornate',
    icon: 'Crown',
    promptPrefix: 'traditional Indian art, rich heritage, ornate patterns',
    promptSuffix: 'golden accents, intricate borders, cultural richness, warm tones, royal aesthetic',
    negativeAdditions: 'modern, minimalist, western',
    cfgOverride: 8,
    gradient: 'from-amber-600 to-yellow-600',
  },
]

export interface StyleSlice {
  selectedStyle: string | null
  setSelectedStyle: (id: string | null) => void
  getActivePreset: () => StylePreset | null
}

export const createStyleSlice: StateCreator<StyleSlice> = (set, get) => ({
  selectedStyle: null,
  setSelectedStyle: (id) => set({ selectedStyle: id }),
  getActivePreset: () => {
    const { selectedStyle } = get()
    return STYLE_PRESETS.find((s) => s.id === selectedStyle) ?? null
  },
})

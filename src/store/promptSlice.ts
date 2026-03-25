import type { StateCreator } from 'zustand'
import type { Tag, TagCategory, PromptStrengths } from '@/types/prompt'

export interface PromptSlice {
  tags: Tag[]
  customText: string
  negativePrompt: string
  strengths: PromptStrengths
  addTag: (label: string, weight: number, category: TagCategory) => void
  removeTag: (id: string) => void
  updateTagWeight: (id: string, weight: number) => void
  setCustomText: (text: string) => void
  setNegativePrompt: (text: string) => void
  setStrength: (key: keyof PromptStrengths, value: number) => void
  clearTags: () => void
}

let tagCounter = 0

export const createPromptSlice: StateCreator<PromptSlice> = (set) => ({
  tags: [],
  customText: '',
  negativePrompt: 'blurry, bad quality, worst quality, low resolution, deformed, ugly',
  strengths: { creativity: 50, realism: 50, detail: 40 },

  addTag: (label, weight, category) =>
    set((state) => {
      if (state.tags.some((t) => t.label === label && t.category === category)) return state
      return {
        tags: [...state.tags, { id: `tag_${++tagCounter}`, label, weight, category }],
      }
    }),

  removeTag: (id) =>
    set((state) => ({ tags: state.tags.filter((t) => t.id !== id) })),

  updateTagWeight: (id, weight) =>
    set((state) => ({
      tags: state.tags.map((t) => (t.id === id ? { ...t, weight } : t)),
    })),

  setCustomText: (text) => set({ customText: text }),
  setNegativePrompt: (text) => set({ negativePrompt: text }),
  setStrength: (key, value) =>
    set((state) => ({ strengths: { ...state.strengths, [key]: value } })),
  clearTags: () => set({ tags: [], customText: '' }),
})

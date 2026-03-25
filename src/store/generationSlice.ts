import type { StateCreator } from 'zustand'
import type { GenerationResult } from '@/types/generation'

export interface GenerationSlice {
  results: GenerationResult[]
  isGenerating: boolean
  progress: number
  currentEta: number
  addResult: (result: GenerationResult) => void
  removeResult: (id: string) => void
  clearResults: () => void
  setGenerating: (v: boolean) => void
  setProgress: (p: number, eta: number) => void
}

export const createGenerationSlice: StateCreator<GenerationSlice> = (set) => ({
  results: [],
  isGenerating: false,
  progress: 0,
  currentEta: 0,

  addResult: (result) =>
    set((state) => ({ results: [result, ...state.results] })),

  removeResult: (id) =>
    set((state) => ({ results: state.results.filter((r) => r.id !== id) })),

  clearResults: () => set({ results: [] }),
  setGenerating: (v) => set({ isGenerating: v, progress: v ? 0 : 0 }),
  setProgress: (p, eta) => set({ progress: p, currentEta: eta }),
})

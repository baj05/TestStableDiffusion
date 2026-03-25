import { create } from 'zustand'
import { createPromptSlice, type PromptSlice } from './promptSlice'
import { createStyleSlice, type StyleSlice } from './styleSlice'
import { createGenerationSlice, type GenerationSlice } from './generationSlice'
import { createLayoutSlice, type LayoutSlice } from './layoutSlice'
import { createUISlice, type UISlice } from './uiSlice'

export type AppStore = PromptSlice & StyleSlice & GenerationSlice & LayoutSlice & UISlice

export const useStore = create<AppStore>()((...a) => ({
  ...createPromptSlice(...a),
  ...createStyleSlice(...a),
  ...createGenerationSlice(...a),
  ...createLayoutSlice(...a),
  ...createUISlice(...a),
}))

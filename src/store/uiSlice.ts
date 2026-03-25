import type { StateCreator } from 'zustand'

export type WorkflowStep = 'style' | 'prompt' | 'preview' | 'generate' | 'refine'

export const WORKFLOW_STEPS: { id: WorkflowStep; label: string; number: number }[] = [
  { id: 'style', label: 'Choose Style', number: 1 },
  { id: 'prompt', label: 'Build Prompt', number: 2 },
  { id: 'preview', label: 'Preview Layout', number: 3 },
  { id: 'generate', label: 'Generate', number: 4 },
  { id: 'refine', label: 'Refine', number: 5 },
]

export interface UISlice {
  activeStep: WorkflowStep
  sidebarCollapsed: boolean
  imageModalId: string | null
  sdOnline: boolean
  sdModel: string
  setActiveStep: (step: WorkflowStep) => void
  toggleSidebar: () => void
  setImageModal: (id: string | null) => void
  setSDStatus: (online: boolean, model: string) => void
}

export const createUISlice: StateCreator<UISlice> = (set) => ({
  activeStep: 'style',
  sidebarCollapsed: false,
  imageModalId: null,
  sdOnline: false,
  sdModel: '',

  setActiveStep: (step) => set({ activeStep: step }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setImageModal: (id) => set({ imageModalId: id }),
  setSDStatus: (online, model) => set({ sdOnline: online, sdModel: model }),
})

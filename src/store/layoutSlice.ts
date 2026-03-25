import type { StateCreator } from 'zustand'
import type { LayoutBlock, BlockType } from '@/types/layout'

export interface LayoutSlice {
  blocks: LayoutBlock[]
  selectedBlockId: string | null
  addBlock: (type: BlockType) => void
  removeBlock: (id: string) => void
  updateBlock: (id: string, updates: Partial<LayoutBlock>) => void
  selectBlock: (id: string | null) => void
  resetLayout: () => void
}

let blockCounter = 0

const DEFAULT_BLOCKS: LayoutBlock[] = [
  { id: 'default_logo', type: 'logo', x: 10, y: 8, width: 15, height: 12, label: 'Logo' },
  { id: 'default_heading', type: 'heading', x: 15, y: 35, width: 70, height: 10, label: 'Heading Text' },
  { id: 'default_body', type: 'body', x: 20, y: 50, width: 60, height: 15, label: 'Body Text' },
  { id: 'default_image', type: 'image', x: 10, y: 70, width: 80, height: 25, label: 'Image Area' },
]

const BLOCK_DEFAULTS: Record<BlockType, Partial<LayoutBlock>> = {
  logo: { width: 15, height: 12, label: 'Logo' },
  heading: { width: 60, height: 8, label: 'Heading' },
  body: { width: 50, height: 12, label: 'Body Text' },
  image: { width: 70, height: 30, label: 'Image' },
  icon: { width: 8, height: 8, label: 'Icon' },
}

export const createLayoutSlice: StateCreator<LayoutSlice> = (set) => ({
  blocks: DEFAULT_BLOCKS,
  selectedBlockId: null,

  addBlock: (type) =>
    set((state) => {
      const defaults = BLOCK_DEFAULTS[type]
      const block: LayoutBlock = {
        id: `block_${++blockCounter}`,
        type,
        x: 20 + Math.random() * 30,
        y: 20 + Math.random() * 30,
        width: defaults.width ?? 20,
        height: defaults.height ?? 10,
        label: defaults.label ?? type,
      }
      return { blocks: [...state.blocks, block] }
    }),

  removeBlock: (id) =>
    set((state) => ({
      blocks: state.blocks.filter((b) => b.id !== id),
      selectedBlockId: state.selectedBlockId === id ? null : state.selectedBlockId,
    })),

  updateBlock: (id, updates) =>
    set((state) => ({
      blocks: state.blocks.map((b) => (b.id === id ? { ...b, ...updates } : b)),
    })),

  selectBlock: (id) => set({ selectedBlockId: id }),

  resetLayout: () => set({ blocks: DEFAULT_BLOCKS, selectedBlockId: null }),
})

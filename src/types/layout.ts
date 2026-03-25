export type BlockType = 'logo' | 'heading' | 'body' | 'image' | 'icon'

export interface LayoutBlock {
  id: string
  type: BlockType
  x: number // percentage 0-100
  y: number // percentage 0-100
  width: number // percentage 0-100
  height: number // percentage 0-100
  label: string
}

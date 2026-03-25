export type TagCategory = 'subject' | 'style' | 'lighting' | 'composition' | 'mood'

export interface Tag {
  id: string
  label: string
  weight: number
  category: TagCategory
}

export interface PresetTag {
  label: string
  weight: number
}

export interface PromptScore {
  clarity: number
  styleDepth: number
  detailRichness: number
}

export interface PromptStrengths {
  creativity: number // 0-100, maps to CFG scale (inverted)
  realism: number    // 0-100
  detail: number     // 0-100, maps to steps
}

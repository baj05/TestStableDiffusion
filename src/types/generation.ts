export interface GenerationRequest {
  prompt: string
  negative_prompt: string
  width: number
  height: number
  steps: number
  cfg_scale: number
  sampler_name: string
  seed: number
  batch_size: number
}

export interface GenerationResult {
  id: string
  prompt: string
  imageUrl: string // blob URL from base64
  seed: number
  width: number
  height: number
  steps: number
  cfg_scale: number
  timestamp: number
}

export interface GenerationProgress {
  progress: number // 0.0 to 1.0
  eta_relative: number
  current_image: string | null
}

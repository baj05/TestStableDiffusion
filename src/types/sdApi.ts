export interface SDModel {
  title: string
  model_name: string
  filename: string
}

export interface SDSampler {
  name: string
  aliases: string[]
}

export interface SDOptions {
  sd_model_checkpoint: string
  [key: string]: unknown
}

export interface SDMemory {
  ram: { used: number; total: number }
  cuda?: { system: { used: number; total: number } }
}

export interface SDTxt2ImgResponse {
  images: string[] // base64 encoded
  info: string // JSON string with seed, etc.
  parameters: Record<string, unknown>
}

export interface SDProgressResponse {
  progress: number
  eta_relative: number
  state: { sampling_step: number; sampling_steps: number }
  current_image: string | null
}

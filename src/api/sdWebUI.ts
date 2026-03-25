import type { SDModel, SDSampler, SDTxt2ImgResponse, SDProgressResponse, SDOptions, SDMemory } from '@/types/sdApi'
import type { GenerationRequest } from '@/types/generation'

const BASE_URL = '/sdapi/v1'
const TIMEOUT = 300000 // 5 min for CPU generation

async function sdFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT)

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', ...options?.headers },
    })
    if (!res.ok) {
      const text = await res.text().catch(() => 'Unknown error')
      throw new Error(`SD API error ${res.status}: ${text.slice(0, 300)}`)
    }
    return res.json()
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') {
      throw new Error('Request timed out. CPU generation can take 2-5 minutes — try reducing steps or resolution.')
    }
    throw e
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function checkStatus(): Promise<{ online: boolean; model: string; ram: string; vram: string | null }> {
  try {
    const [options, memory] = await Promise.all([
      sdFetch<SDOptions>('/options'),
      sdFetch<SDMemory>('/memory'),
    ])
    const ramUsed = (memory.ram.used / 1e9).toFixed(1)
    const ramTotal = (memory.ram.total / 1e9).toFixed(1)
    const vram = memory.cuda
      ? `${(memory.cuda.system.used / 1e9).toFixed(1)} / ${(memory.cuda.system.total / 1e9).toFixed(1)} GB`
      : null
    return {
      online: true,
      model: options.sd_model_checkpoint || 'Unknown',
      ram: `${ramUsed} / ${ramTotal} GB`,
      vram,
    }
  } catch {
    return { online: false, model: '', ram: '', vram: null }
  }
}

export async function listModels(): Promise<SDModel[]> {
  return sdFetch<SDModel[]>('/sd-models')
}

export async function listSamplers(): Promise<SDSampler[]> {
  return sdFetch<SDSampler[]>('/samplers')
}

export async function setModel(modelName: string): Promise<void> {
  await sdFetch('/options', {
    method: 'POST',
    body: JSON.stringify({ sd_model_checkpoint: modelName }),
  })
}

export async function txt2img(params: GenerationRequest): Promise<SDTxt2ImgResponse> {
  return sdFetch<SDTxt2ImgResponse>('/txt2img', {
    method: 'POST',
    body: JSON.stringify(params),
  })
}

export async function getProgress(): Promise<SDProgressResponse> {
  return sdFetch<SDProgressResponse>('/progress')
}

export async function interrupt(): Promise<void> {
  await sdFetch('/interrupt', { method: 'POST' })
}

export async function upscaleImage(imageBase64: string, upscaler: string = 'R-ESRGAN 4x+'): Promise<string> {
  const res = await sdFetch<{ image: string }>('/extra-single-image', {
    method: 'POST',
    body: JSON.stringify({
      image: imageBase64,
      upscaling_resize: 2,
      upscaler_1: upscaler,
    }),
  })
  return res.image
}

export function base64ToBlobUrl(base64: string): string {
  const byteChars = atob(base64)
  const byteNums = new Array(byteChars.length)
  for (let i = 0; i < byteChars.length; i++) {
    byteNums[i] = byteChars.charCodeAt(i)
  }
  const blob = new Blob([new Uint8Array(byteNums)], { type: 'image/png' })
  return URL.createObjectURL(blob)
}

export function downloadImage(blobUrl: string, filename: string = 'generated.png') {
  const a = document.createElement('a')
  a.href = blobUrl
  a.download = filename
  a.click()
}

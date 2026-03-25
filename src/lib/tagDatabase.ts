import type { TagCategory, PresetTag } from '@/types/prompt'

export const TAG_DATABASE: Record<TagCategory, PresetTag[]> = {
  subject: [
    { label: 'portrait', weight: 1.0 },
    { label: 'landscape', weight: 1.0 },
    { label: 'product shot', weight: 1.0 },
    { label: 'logo design', weight: 1.0 },
    { label: 'architecture', weight: 1.0 },
    { label: 'character design', weight: 1.0 },
    { label: 'food photography', weight: 1.0 },
    { label: 'animal', weight: 1.0 },
    { label: 'vehicle', weight: 1.0 },
    { label: 'abstract art', weight: 1.0 },
    { label: 'fashion', weight: 1.0 },
    { label: 'interior design', weight: 1.0 },
    { label: 'cityscape', weight: 1.0 },
    { label: 'fantasy creature', weight: 1.0 },
    { label: 'sci-fi scene', weight: 1.0 },
    { label: 'nature close-up', weight: 1.0 },
    { label: 'icon set', weight: 1.0 },
    { label: 'poster design', weight: 1.0 },
    { label: 'book cover', weight: 1.0 },
    { label: 'UI mockup', weight: 1.0 },
  ],
  style: [
    { label: 'cinematic', weight: 1.2 },
    { label: 'photorealistic', weight: 1.2 },
    { label: 'oil painting', weight: 1.1 },
    { label: 'watercolor', weight: 1.1 },
    { label: 'digital art', weight: 1.0 },
    { label: 'anime', weight: 1.1 },
    { label: 'pixel art', weight: 1.0 },
    { label: 'vector illustration', weight: 1.0 },
    { label: 'comic book', weight: 1.0 },
    { label: 'concept art', weight: 1.1 },
    { label: 'minimalist', weight: 1.0 },
    { label: '3D render', weight: 1.1 },
    { label: 'flat design', weight: 1.0 },
    { label: 'retro vintage', weight: 1.0 },
    { label: 'cyberpunk', weight: 1.1 },
    { label: 'steampunk', weight: 1.0 },
    { label: 'art nouveau', weight: 1.0 },
    { label: 'isometric', weight: 1.0 },
    { label: 'vaporwave', weight: 1.0 },
    { label: 'ukiyo-e', weight: 1.0 },
  ],
  lighting: [
    { label: 'golden hour', weight: 1.1 },
    { label: 'studio lighting', weight: 1.0 },
    { label: 'dramatic lighting', weight: 1.1 },
    { label: 'neon lighting', weight: 1.1 },
    { label: 'natural light', weight: 1.0 },
    { label: 'soft diffused light', weight: 1.0 },
    { label: 'backlit', weight: 1.0 },
    { label: 'rim lighting', weight: 1.0 },
    { label: 'volumetric fog', weight: 1.1 },
    { label: 'high contrast', weight: 1.0 },
    { label: 'low key', weight: 1.0 },
    { label: 'high key', weight: 1.0 },
    { label: 'moonlight', weight: 1.0 },
    { label: 'candlelight', weight: 1.0 },
    { label: 'ambient occlusion', weight: 1.0 },
  ],
  composition: [
    { label: 'rule of thirds', weight: 1.0 },
    { label: 'symmetrical', weight: 1.0 },
    { label: 'close-up', weight: 1.0 },
    { label: 'wide angle', weight: 1.0 },
    { label: 'birds eye view', weight: 1.0 },
    { label: 'depth of field', weight: 1.0 },
    { label: 'centered composition', weight: 1.0 },
    { label: 'diagonal composition', weight: 1.0 },
    { label: 'macro', weight: 1.0 },
    { label: 'panoramic', weight: 1.0 },
    { label: 'full body shot', weight: 1.0 },
    { label: 'extreme close-up', weight: 1.0 },
    { label: 'dutch angle', weight: 1.0 },
    { label: 'negative space', weight: 1.0 },
    { label: 'leading lines', weight: 1.0 },
  ],
  mood: [
    { label: 'dramatic', weight: 1.1 },
    { label: 'serene', weight: 1.0 },
    { label: 'mysterious', weight: 1.0 },
    { label: 'energetic', weight: 1.0 },
    { label: 'melancholic', weight: 1.0 },
    { label: 'luxurious', weight: 1.1 },
    { label: 'whimsical', weight: 1.0 },
    { label: 'dark and moody', weight: 1.0 },
    { label: 'cheerful', weight: 1.0 },
    { label: 'epic', weight: 1.1 },
    { label: 'ethereal', weight: 1.0 },
    { label: 'nostalgic', weight: 1.0 },
    { label: 'futuristic', weight: 1.0 },
    { label: 'elegant', weight: 1.0 },
    { label: 'raw and gritty', weight: 1.0 },
  ],
}

export const CATEGORY_LABELS: Record<TagCategory, string> = {
  subject: 'Subject',
  style: 'Style',
  lighting: 'Lighting',
  composition: 'Composition',
  mood: 'Mood',
}

export const CATEGORY_ICONS: Record<TagCategory, string> = {
  subject: 'Image',
  style: 'Palette',
  lighting: 'Sun',
  composition: 'Layout',
  mood: 'Heart',
}

export function getAllTags(): { label: string; category: TagCategory; weight: number }[] {
  const all: { label: string; category: TagCategory; weight: number }[] = []
  for (const [cat, tags] of Object.entries(TAG_DATABASE)) {
    for (const tag of tags) {
      all.push({ ...tag, category: cat as TagCategory })
    }
  }
  return all
}

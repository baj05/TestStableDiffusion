export type FontCategory = 'serif' | 'sans-serif' | 'luxury' | 'tech' | 'handwritten'

export interface FontEntry {
  name: string
  category: FontCategory
  googleName: string // for loading from Google Fonts
  sampleText?: string
}

export const FONTS: FontEntry[] = [
  // Serif
  { name: 'Playfair Display', category: 'serif', googleName: 'Playfair+Display:wght@400;700' },
  { name: 'Lora', category: 'serif', googleName: 'Lora:wght@400;700' },
  { name: 'Merriweather', category: 'serif', googleName: 'Merriweather:wght@400;700' },
  { name: 'Libre Baskerville', category: 'serif', googleName: 'Libre+Baskerville:wght@400;700' },
  { name: 'Cormorant Garamond', category: 'serif', googleName: 'Cormorant+Garamond:wght@400;700' },
  { name: 'EB Garamond', category: 'serif', googleName: 'EB+Garamond:wght@400;700' },

  // Sans-serif
  { name: 'Inter', category: 'sans-serif', googleName: 'Inter:wght@400;600;700' },
  { name: 'Poppins', category: 'sans-serif', googleName: 'Poppins:wght@400;600;700' },
  { name: 'Montserrat', category: 'sans-serif', googleName: 'Montserrat:wght@400;600;700' },
  { name: 'Space Grotesk', category: 'sans-serif', googleName: 'Space+Grotesk:wght@400;600;700' },
  { name: 'DM Sans', category: 'sans-serif', googleName: 'DM+Sans:wght@400;500;700' },
  { name: 'Outfit', category: 'sans-serif', googleName: 'Outfit:wght@400;600;700' },

  // Luxury
  { name: 'Bodoni Moda', category: 'luxury', googleName: 'Bodoni+Moda:wght@400;700' },
  { name: 'Cinzel', category: 'luxury', googleName: 'Cinzel:wght@400;700' },
  { name: 'Josefin Sans', category: 'luxury', googleName: 'Josefin+Sans:wght@300;400;600' },
  { name: 'Tenor Sans', category: 'luxury', googleName: 'Tenor+Sans' },
  { name: 'Cormorant', category: 'luxury', googleName: 'Cormorant:wght@400;600;700' },

  // Tech
  { name: 'JetBrains Mono', category: 'tech', googleName: 'JetBrains+Mono:wght@400;700' },
  { name: 'Source Code Pro', category: 'tech', googleName: 'Source+Code+Pro:wght@400;700' },
  { name: 'Orbitron', category: 'tech', googleName: 'Orbitron:wght@400;700' },
  { name: 'Rajdhani', category: 'tech', googleName: 'Rajdhani:wght@400;600;700' },
  { name: 'Exo 2', category: 'tech', googleName: 'Exo+2:wght@400;600;700' },

  // Handwritten
  { name: 'Pacifico', category: 'handwritten', googleName: 'Pacifico' },
  { name: 'Dancing Script', category: 'handwritten', googleName: 'Dancing+Script:wght@400;700' },
  { name: 'Caveat', category: 'handwritten', googleName: 'Caveat:wght@400;700' },
  { name: 'Satisfy', category: 'handwritten', googleName: 'Satisfy' },
  { name: 'Great Vibes', category: 'handwritten', googleName: 'Great+Vibes' },
]

export const FONT_CATEGORIES: { id: FontCategory; label: string }[] = [
  { id: 'serif', label: 'Serif' },
  { id: 'sans-serif', label: 'Sans Serif' },
  { id: 'luxury', label: 'Luxury' },
  { id: 'tech', label: 'Tech' },
  { id: 'handwritten', label: 'Handwritten' },
]

const loadedFonts = new Set<string>()

export function loadFont(font: FontEntry) {
  if (loadedFonts.has(font.name)) return
  loadedFonts.add(font.name)

  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?family=${font.googleName}&display=swap`
  document.head.appendChild(link)
}

export function loadAllFonts() {
  FONTS.forEach(loadFont)
}

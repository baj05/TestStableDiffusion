import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FONTS, FONT_CATEGORIES, loadAllFonts, type FontCategory } from '@/lib/fontDatabase'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { clsx } from 'clsx'

export function TypographyPanel() {
  const [activeCategory, setActiveCategory] = useState<FontCategory | 'all'>('all')
  const [selectedFont, setSelectedFont] = useState<string>('Inter')
  const [previewText, setPreviewText] = useState('The quick brown fox jumps')

  useEffect(() => {
    loadAllFonts()
  }, [])

  const filteredFonts = activeCategory === 'all'
    ? FONTS
    : FONTS.filter(f => f.category === activeCategory)

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-white/90">Typography</h2>
        <p className="text-xs text-white/40 mt-1">Select fonts and preview text styles</p>
      </div>

      {/* Preview text input */}
      <input
        type="text"
        value={previewText}
        onChange={(e) => setPreviewText(e.target.value)}
        placeholder="Type preview text..."
        className="w-full bg-surface-2 border border-white/[0.06] rounded-xl px-3 py-2 text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:border-accent/40"
      />

      {/* Selected font preview */}
      <GlassPanel className="text-center py-6">
        <p className="text-2xl text-white/80" style={{ fontFamily: selectedFont }}>
          {previewText || 'Preview Text'}
        </p>
        <p className="text-xs text-white/30 mt-2">{selectedFont}</p>
      </GlassPanel>

      {/* Category tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveCategory('all')}
          className={clsx(
            'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors',
            activeCategory === 'all' ? 'bg-accent text-white' : 'text-white/40 hover:text-white/60 hover:bg-white/5',
          )}
        >
          All
        </button>
        {FONT_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={clsx(
              'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors',
              activeCategory === cat.id ? 'bg-accent text-white' : 'text-white/40 hover:text-white/60 hover:bg-white/5',
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Font list */}
      <div className="space-y-1.5 max-h-64 overflow-y-auto">
        {filteredFonts.map((font, i) => (
          <motion.button
            key={font.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.02 }}
            onClick={() => setSelectedFont(font.name)}
            className={clsx(
              'w-full text-left px-3 py-2 rounded-xl transition-all duration-200 border',
              selectedFont === font.name
                ? 'bg-accent/10 border-accent/30'
                : 'bg-transparent border-transparent hover:bg-white/5',
            )}
          >
            <p className="text-sm text-white/70" style={{ fontFamily: font.name }}>
              {font.name}
            </p>
            <p className="text-xs text-white/25 mt-0.5" style={{ fontFamily: font.name }}>
              {previewText || 'Sample text preview'}
            </p>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

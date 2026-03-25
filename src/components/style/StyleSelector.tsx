import { motion } from 'framer-motion'
import { useStore } from '@/store'
import { STYLE_PRESETS } from '@/store/styleSlice'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Sparkles, Camera, Box, Minus, Crown } from 'lucide-react'
import { clsx } from 'clsx'

const ICONS: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles size={20} />,
  Camera: <Camera size={20} />,
  Box: <Box size={20} />,
  Minus: <Minus size={20} />,
  Crown: <Crown size={20} />,
}

export function StyleSelector() {
  const { selectedStyle, setSelectedStyle } = useStore()

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-white/90">Choose Your Style</h2>
        <p className="text-xs text-white/40 mt-1">Select a style preset to shape your image generation</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {STYLE_PRESETS.map((preset, i) => {
          const active = selectedStyle === preset.id
          return (
            <motion.div
              key={preset.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassPanel
                hover
                onClick={() => setSelectedStyle(active ? null : preset.id)}
                className={clsx(
                  'relative overflow-hidden transition-all duration-300',
                  active && 'glow-border bg-accent/5',
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={clsx(
                    'flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br',
                    preset.gradient,
                    'text-white shrink-0',
                  )}>
                    {ICONS[preset.icon]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-white/90">{preset.name}</h3>
                      {active && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="px-1.5 py-0.5 text-[9px] font-bold bg-accent rounded-full text-white uppercase"
                        >
                          Active
                        </motion.span>
                      )}
                    </div>
                    <p className="text-xs text-white/40 mt-0.5">{preset.description}</p>
                  </div>
                </div>
                {/* Glow effect when active */}
                {active && (
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-accent/5 to-transparent" />
                )}
              </GlassPanel>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

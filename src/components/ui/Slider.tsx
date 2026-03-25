import { clsx } from 'clsx'

interface SliderProps {
  label: string
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  step?: number
  suffix?: string
}

export function Slider({ label, value, onChange, min = 0, max = 100, step = 1, suffix = '%' }: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-white/50">{label}</span>
        <span className="text-white/80 font-medium tabular-nums">{value}{suffix}</span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={clsx(
            'w-full h-1.5 rounded-full appearance-none cursor-pointer',
            'bg-surface-3 outline-none',
            '[&::-webkit-slider-thumb]:appearance-none',
            '[&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5',
            '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent',
            '[&::-webkit-slider-thumb]:shadow-[0_0_8px_rgba(124,92,255,0.5)]',
            '[&::-webkit-slider-thumb]:cursor-pointer',
          )}
          style={{
            background: `linear-gradient(to right, #7c5cff ${pct}%, #252540 ${pct}%)`,
          }}
        />
      </div>
    </div>
  )
}

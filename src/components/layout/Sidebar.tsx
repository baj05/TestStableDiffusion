import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store'
import { WORKFLOW_STEPS, type WorkflowStep } from '@/store/uiSlice'
import { Palette, PenTool, Eye, Zap, RefreshCw, ChevronLeft, ChevronRight, Wifi, WifiOff } from 'lucide-react'
import { clsx } from 'clsx'

const STEP_ICONS: Record<WorkflowStep, React.ReactNode> = {
  style: <Palette size={16} />,
  prompt: <PenTool size={16} />,
  preview: <Eye size={16} />,
  generate: <Zap size={16} />,
  refine: <RefreshCw size={16} />,
}

export function Sidebar() {
  const { activeStep, setActiveStep, sidebarCollapsed, toggleSidebar, sdOnline, sdModel } = useStore()

  return (
    <div className={clsx(
      'relative flex flex-col border-r border-white/[0.06] bg-surface-1/80 backdrop-blur-xl transition-all duration-300',
      sidebarCollapsed ? 'w-16' : 'w-64',
    )}>
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-white/[0.06]">
        {!sidebarCollapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 min-w-0">
            <h1 className="text-sm font-bold text-gradient truncate">Image Generator</h1>
            <div className={clsx('flex items-center gap-1.5 mt-1', sdOnline ? 'text-success' : 'text-red-400')}>
              {sdOnline ? <Wifi size={10} /> : <WifiOff size={10} />}
              <span className="text-[10px] truncate">
                {sdOnline ? sdModel.split('[')[0]?.trim() || 'Connected' : 'SD Offline'}
              </span>
            </div>
          </motion.div>
        )}
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white/80 transition-colors"
        >
          {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Steps */}
      <nav className="flex-1 p-2 space-y-1">
        {WORKFLOW_STEPS.map((step) => (
          <button
            key={step.id}
            onClick={() => setActiveStep(step.id)}
            className={clsx(
              'w-full flex items-center gap-3 rounded-xl transition-all duration-200',
              sidebarCollapsed ? 'p-2.5 justify-center' : 'px-3 py-2.5',
              activeStep === step.id
                ? 'bg-accent/15 text-accent border border-accent/20'
                : 'text-white/50 hover:text-white/80 hover:bg-white/5',
            )}
          >
            <div className={clsx(
              'flex items-center justify-center w-7 h-7 rounded-lg text-xs font-semibold',
              activeStep === step.id ? 'bg-accent text-white' : 'bg-surface-3 text-white/40',
            )}>
              {sidebarCollapsed ? STEP_ICONS[step.id] : step.number}
            </div>
            <AnimatePresence>
              {!sidebarCollapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="text-sm font-medium whitespace-nowrap overflow-hidden"
                >
                  {step.label}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        ))}
      </nav>

      {/* Footer hint */}
      {!sidebarCollapsed && (
        <div className="p-4 border-t border-white/[0.06]">
          <p className="text-[10px] text-white/20 leading-relaxed">
            Ctrl+Enter to generate{'\n'}Esc to close modals
          </p>
        </div>
      )}
    </div>
  )
}

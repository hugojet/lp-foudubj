import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Info } from 'lucide-react'

type OfferConditionsProps = {
  items: string[]
  warning?: string
}

export function OfferConditions({ items, warning }: OfferConditionsProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div
      ref={rootRef}
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-mist transition hover:border-blue/40 hover:bg-blue/10 hover:text-blue-bright"
      >
        <Info className="size-3.5" aria-hidden />
        Conditions
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 top-[calc(100%+8px)] z-30 w-[min(18.5rem,calc(100vw-3rem))] rounded-2xl border border-line bg-ink-soft/95 p-3.5 text-left shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          >
            <ul className="space-y-2 text-xs leading-snug text-mist">
              {items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-blue-bright" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {warning && (
              <p className="mt-3 border-t border-line pt-3 text-xs font-medium leading-snug text-red-400">
                {warning}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

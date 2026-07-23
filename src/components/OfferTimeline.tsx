import { motion } from 'framer-motion'
import type { TimelineStep } from '../data/offers'

type OfferTimelineProps = {
  steps: TimelineStep[]
  offerId: string
}

function StepNumber({
  index,
  size = 'md',
}: {
  index: number
  size?: 'sm' | 'md'
}) {
  const dim = size === 'md' ? 'size-11 text-base' : 'size-10 text-sm'

  return (
    <span
      className={`relative z-10 flex ${dim} shrink-0 items-center justify-center rounded-full border-2 border-green-soft/70 bg-green font-display font-extrabold text-ink`}
      style={{
        boxShadow: 'inset 0 0 14px rgba(255,255,255,0.28)',
      }}
    >
      {index + 1}
    </span>
  )
}

export function OfferTimeline({ steps, offerId }: OfferTimelineProps) {
  return (
    <>
      {/* Desktop — vertical */}
      <ol className="relative hidden md:flex md:flex-col">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isLast = index === steps.length - 1

          return (
            <li key={`${offerId}-d-${index}`} className="relative flex gap-4">
              <div className="relative flex w-11 shrink-0 flex-col items-center">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: index * 0.2,
                    type: 'spring',
                    stiffness: 320,
                    damping: 18,
                  }}
                >
                  <StepNumber index={index} />
                </motion.div>

                {!isLast && (
                  <div className="relative my-1 w-0.5 flex-1 min-h-12 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: '100%' }}
                      transition={{
                        delay: index * 0.2 + 0.15,
                        duration: 0.45,
                        ease: 'easeOut',
                      }}
                      className="w-full bg-gradient-to-b from-green via-blue to-blue/40"
                    />
                  </div>
                )}
              </div>

              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: index * 0.2 + 0.1,
                  duration: 0.4,
                  ease: 'easeOut',
                }}
                className={`glass flex-1 rounded-2xl px-4 py-4 ${isLast ? '' : 'mb-4'}`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue/15 text-blue-bright">
                    <Icon className="size-4" strokeWidth={2.1} aria-hidden />
                  </span>
                  <p className="text-left text-[15px] font-medium leading-snug text-snow">
                    {step.label}
                  </p>
                </div>
              </motion.div>
            </li>
          )
        })}
      </ol>

      {/* Mobile — horizontal */}
      <ol className="relative flex md:hidden snap-x snap-mandatory gap-0 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isLast = index === steps.length - 1

          return (
            <li
              key={`${offerId}-m-${index}`}
              className="relative flex min-w-[82%] shrink-0 snap-center flex-col"
            >
              <div className="mb-3 flex w-full items-center">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: index * 0.2,
                    type: 'spring',
                    stiffness: 320,
                    damping: 18,
                  }}
                >
                  <StepNumber index={index} size="sm" />
                </motion.div>

                {!isLast && (
                  <div className="relative mx-2 h-0.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{
                        delay: index * 0.2 + 0.15,
                        duration: 0.45,
                        ease: 'easeOut',
                      }}
                      className="h-full bg-gradient-to-r from-green via-blue to-blue/40"
                    />
                  </div>
                )}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.2 + 0.1,
                  duration: 0.4,
                  ease: 'easeOut',
                }}
                className={`glass mr-3 rounded-2xl px-4 py-4 ${isLast ? 'mr-0' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue/15 text-blue-bright">
                    <Icon className="size-4" strokeWidth={2.1} aria-hidden />
                  </span>
                  <p className="text-left text-[15px] font-medium leading-snug text-snow">
                    {step.label}
                  </p>
                </div>
              </motion.div>
            </li>
          )
        })}
      </ol>
    </>
  )
}

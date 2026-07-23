import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, ChevronDown, Gift, Zap } from 'lucide-react'
import { offers } from '../data/offers'
import { OfferConditions } from './OfferConditions'
import { OfferTimeline } from './OfferTimeline'

export function Offers() {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section id="offres" className="relative scroll-mt-8 px-6 py-20 md:px-8 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(75,168,247,0.14),transparent_55%)]" />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-blue-bright">
            Deux offres distinctes
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-snow md:text-5xl">
            Choisis ton bonus
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {offers.map((offer, index) => {
            const isOpen = openId === offer.id
            const Icon = index === 0 ? Gift : Zap

            return (
              <motion.article
                key={offer.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`glass relative rounded-3xl p-6 md:p-7 transition duration-300 ${
                  isOpen
                    ? 'ring-2 ring-blue/50 shadow-[0_0_50px_rgba(75,168,247,0.22)]'
                    : 'hover:border-blue/30'
                }`}
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-blue/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-bright">
                    {offer.badge}
                  </span>
                  <span className="rounded-full border border-green/30 bg-green/10 px-3 py-1 text-xs font-semibold text-green-soft">
                    {offer.highlight}
                  </span>
                </div>

                <div className="mb-5 flex items-start gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-blue/15 text-blue-bright">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-2xl font-bold leading-tight text-snow md:text-[1.7rem]">
                      {offer.title}
                    </h3>
                    {offer.conditions && (
                      <div className="mt-2.5">
                        <OfferConditions
                          items={offer.conditions.items}
                          warning={offer.conditions.warning}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <ul className="mb-6 space-y-2.5">
                  {offer.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2.5 text-sm text-mist">
                      <Check className="size-4 shrink-0 text-green" aria-hidden />
                      {perk}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3">
                  <a
                    href={offer.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-blue px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-deep"
                  >
                    {offer.cta}
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                  </a>

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : offer.id)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-line bg-white/5 px-5 py-3 text-sm font-medium text-snow transition hover:bg-white/10"
                  >
                    Comment ça fonctionne ?
                    <ChevronDown
                      className={`size-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden
                    />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`timeline-${offer.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: 'auto',
                        opacity: 1,
                        transitionEnd: { overflow: 'visible' },
                      }}
                      exit={{ height: 0, opacity: 0, overflow: 'hidden' }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="mt-6 border-t border-line pt-6">
                        <p className="mb-5 text-left text-xs font-semibold uppercase tracking-[0.18em] text-mist">
                          Parcours — {offer.badge}
                        </p>
                        <OfferTimeline steps={offer.timeline} offerId={offer.id} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

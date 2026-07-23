import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export function FinalCTA() {
  return (
    <section className="relative px-6 py-20 md:px-8 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-line px-6 py-16 text-center md:px-12 md:py-20"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(75,168,247,0.32), transparent 55%), linear-gradient(180deg, rgba(20,42,72,0.9), rgba(6,16,31,0.95))',
        }}
      >
        <h2 className="font-display text-4xl font-bold tracking-tight text-snow md:text-6xl">
          Prêt à commencer ?
        </h2>

        <a
          href="#offres"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-blue px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_40px_rgba(75,168,247,0.45)] transition hover:bg-blue-deep"
        >
          Accéder aux offres
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </motion.div>
    </section>
  )
}

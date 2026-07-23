import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <header className="relative isolate min-h-[100svh] overflow-hidden hero-grid">
      <div className="pointer-events-none absolute inset-0 noise opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-5xl flex-col justify-center px-6 py-24 text-center md:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, type: 'spring', stiffness: 220, damping: 20 }}
          className="mb-7 flex flex-col items-center gap-3"
        >
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-full bg-blue/30 blur-2xl"
              aria-hidden
            />
            <div className="relative size-28 overflow-hidden rounded-full border-2 border-blue-bright/50 shadow-[0_0_40px_rgba(75,168,247,0.5)] md:size-36">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="lefoudubj."
                width={144}
                height={144}
                className="size-full object-cover"
              />
            </div>
          </div>
          <p className="font-display text-lg font-bold tracking-wide text-snow md:text-xl">
            Le Fou du BJ
          </p>
          <p className="text-sm text-mist">Communauté exclusive</p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="font-display text-glow text-5xl font-extrabold tracking-tight text-snow md:text-7xl md:leading-[1.05]"
        >
          Les meilleures
          <br />
          <span className="bg-gradient-to-r from-blue-bright via-snow to-blue bg-clip-text text-transparent">
            offres Stake
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="mx-auto mt-6 max-w-xl text-lg text-mist md:text-xl"
        >
          Profite de bonus exclusifs réservés à ma communauté.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <a
            href="#offres"
            className="group inline-flex items-center gap-2 rounded-2xl bg-blue px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_40px_rgba(75,168,247,0.5)] transition hover:bg-blue-deep hover:shadow-[0_16px_48px_rgba(75,168,247,0.6)]"
          >
            Découvrir les offres
            <ArrowDown className="size-4 transition group-hover:translate-y-0.5" />
          </a>

          <div className="flex items-center gap-3 text-sm text-mist">
            <span className="rounded-full bg-blue/15 px-3 py-1 text-blue-bright">
              2 offres
            </span>
            <span>Bonus exclusifs</span>
          </div>
        </motion.div>
      </div>
    </header>
  )
}

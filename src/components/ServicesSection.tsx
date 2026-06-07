import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useDevelopmentModal } from '../context/DevelopmentModalContext'
import ExpandingGenreGallery from './ExpandingGenreGallery'

export default function ServicesSection() {
  const { openModal } = useDevelopmentModal()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="features"
      className="overflow-hidden bg-black bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)] px-6 pt-28 pb-12 md:pt-40 md:pb-16"
    >
      <div className="mx-auto max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col items-start gap-6 md:mb-16 md:flex-row md:items-end md:justify-between"
        >
          <h2 className="text-3xl tracking-tight text-white md:text-5xl">Explore by genre</h2>
          <motion.button
            type="button"
            onClick={openModal}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="liquid-glass shrink-0 cursor-pointer rounded-full px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/5"
          >
            Browse 76,000+ titles
          </motion.button>
        </motion.div>

        <ExpandingGenreGallery isInView={isInView} />
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import BookGrid from './BookGrid'
import LazyVideo from './LazyVideo'
import { useDevelopmentModal } from '../context/DevelopmentModalContext'

const FEATURED_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4'

export default function FeaturedVideoSection() {
  const { openModal } = useDevelopmentModal()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="overflow-hidden bg-black px-6 pb-20 pt-6 md:pb-32 md:pt-10">
      <div className="mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.9 }}
          className="relative aspect-video overflow-hidden rounded-3xl"
        >
          <LazyVideo
            className="h-full w-full object-cover"
            src={FEATURED_VIDEO_URL}
            rootMargin="250px 0px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="liquid-glass max-w-md rounded-2xl p-6 md:p-8">
                <p className="mb-3 text-xs uppercase tracking-widest text-white/50">
                  Gutenberg Index
                </p>
                <p className="text-sm leading-relaxed text-white md:text-base">
                  A custom web app built to browse, search, and read the full Project Gutenberg
                  catalog — every title free, forever in the public domain.
                </p>
              </div>

              <motion.button
                type="button"
                onClick={openModal}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="liquid-glass shrink-0 cursor-pointer rounded-full px-8 py-3 text-sm font-medium text-white"
              >
                Open the app
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 flex flex-col items-center text-center md:mt-24"
        >
          <h3
            className="text-3xl tracking-tight text-white md:text-5xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Your next read is waiting.
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50 md:text-base">
            Open the Gutenberg Index and start exploring 76,000+ free books — no account required.
          </p>
          <motion.button
            type="button"
            onClick={openModal}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="liquid-glass mt-8 cursor-pointer rounded-full px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5"
          >
            Open the library
          </motion.button>
        </motion.div>

        <BookGrid />
      </div>
    </section>
  )
}

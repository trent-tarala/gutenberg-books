import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const MIN_DURATION_MS = 4000
const EXIT_DURATION_MS = 900
const COUNT_DURATION_MS = 2200
const TARGET = 76000

const windGusts = [
  { top: '38%', width: '28%', delay: 0.2, duration: 2.4 },
  { top: '48%', width: '42%', delay: 0.9, duration: 2.8 },
  { top: '58%', width: '22%', delay: 1.6, duration: 2.2 },
]

export default function LoadingScreen() {
  const [phase, setPhase] = useState<'loading' | 'exiting' | 'done'>('loading')
  const [count, setCount] = useState(0)
  const [showFinal, setShowFinal] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const start = performance.now()

    const animateCount = (now: number) => {
      const progress = Math.min((now - start) / COUNT_DURATION_MS, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * TARGET))

      if (progress < 1) {
        requestAnimationFrame(animateCount)
      } else {
        window.setTimeout(() => setShowFinal(true), 180)
      }
    }

    requestAnimationFrame(animateCount)

    const minDuration = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MIN_DURATION_MS)
    })

    const pageLoad = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') {
        resolve()
        return
      }

      window.addEventListener('load', () => resolve(), { once: true })
    })

    void Promise.all([minDuration, pageLoad]).then(() => {
      setPhase('exiting')
      window.setTimeout(() => {
        setPhase('done')
        document.body.style.overflow = ''
      }, EXIT_DURATION_MS)
    })

    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  if (phase === 'done') return null

  return (
    <AnimatePresence>
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'exiting' ? 0 : 1 }}
          transition={{ duration: EXIT_DURATION_MS / 1000, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
        >
          {windGusts.map((gust, index) => (
            <motion.div
              key={index}
              className="pointer-events-none absolute h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
              style={{ top: gust.top, width: gust.width, left: '110%' }}
              animate={{ left: ['110%', '-40%'], opacity: [0, 0.7, 0] }}
              transition={{
                duration: gust.duration,
                delay: gust.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}

          <div className="relative flex flex-col items-center text-center">
            <div className="relative h-[1.15em] min-w-[5ch] text-7xl tracking-tight text-white md:text-9xl">
              <AnimatePresence mode="wait">
                {!showFinal ? (
                  <motion.span
                    key="count"
                    initial={{ opacity: 0, y: 20, filter: 'blur(12px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -16, filter: 'blur(8px)', scale: 0.92 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 flex items-center justify-center tabular-nums"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {count.toLocaleString()}
                  </motion.span>
                ) : (
                  <motion.div
                    key="final"
                    initial={{ opacity: 0, y: 24, filter: 'blur(14px)', scale: 0.88 }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    <span>76k</span>
                    <motion.span
                      initial={{ opacity: 0, y: 10, rotate: -20 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    >
                      +
                    </motion.span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: showFinal ? 1 : 0, y: showFinal ? 0 : 12 }}
              transition={{ duration: 0.6, delay: showFinal ? 0.2 : 0 }}
              className="mt-8 text-sm uppercase tracking-[0.45em] text-white/40"
            >
              free books, one search away
            </motion.p>
          </div>
        </motion.div>
    </AnimatePresence>
  )
}

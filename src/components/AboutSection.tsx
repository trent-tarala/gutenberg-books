import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'

type HeadlineWord = {
  text: string
  serif?: boolean
}

const eyebrowWords = ['The', 'open', 'road']

const headlineWords: HeadlineWord[] = [
  { text: 'At' },
  { text: 'the' },
  { text: 'edge' },
  { text: 'of' },
  { text: 'every' },
  { text: 'page,' },
  { text: 'a' },
  { text: 'new horizon' },
  { text: '.' },
  { text: 'Explore' },
  { text: '76,000+' },
  { text: 'free' },
  { text: 'books' },
  { text: 'from' },
  { text: 'Project' },
  { text: 'Gutenberg.' },
]

const wordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: 'blur(10px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function AnimatedWords({
  words,
  isInView,
  delayChildren = 0,
  serifClassName = 'italic text-white/60',
}: {
  words: HeadlineWord[]
  isInView: boolean
  delayChildren?: number
  serifClassName?: string
}) {
  return (
    <motion.span
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.07,
            delayChildren,
          },
        },
      }}
      aria-label={words.map((word) => word.text).join(' ')}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word.text}-${index}`}
          variants={wordVariants}
          className="mr-[0.28em] inline-block last:mr-0"
          style={word.serif ? { fontFamily: "'Instrument Serif', serif" } : undefined}
          aria-hidden="true"
        >
          <span className={word.serif ? serifClassName : undefined}>{word.text}</span>
        </motion.span>
      ))}
    </motion.span>
  )
}

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const eyebrowAsWords = eyebrowWords.map((text) => ({ text }))

  return (
    <section
      id="about"
      ref={ref}
      className="overflow-hidden bg-black bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)] px-6 pb-10 pt-12 md:pb-14 md:pt-16"
    >
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-sm uppercase tracking-widest text-white/40">
          <AnimatedWords
            words={eyebrowAsWords}
            isInView={isInView}
            delayChildren={0}
            serifClassName=""
          />
        </p>

        <h2 className="mx-auto mt-6 max-w-4xl text-4xl leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl">
          <AnimatedWords
            words={headlineWords}
            isInView={isInView}
            delayChildren={0.25}
          />
        </h2>
      </div>
    </section>
  )
}

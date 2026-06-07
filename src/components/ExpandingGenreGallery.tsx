import { useState } from 'react'
import { motion } from 'framer-motion'
import LazyVideo from './LazyVideo'
import { useDevelopmentModal } from '../context/DevelopmentModalContext'

const genres = [
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4',
    shortLabel: 'Fiction',
    title: 'Novels & Stories',
    count: '24,000+',
  },
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4',
    shortLabel: 'Poetry',
    title: 'Verse & Stage',
    count: '8,200+',
  },
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_143803_f635b644-d959-4f16-9d29-cedaeb5c6de0.mp4',
    shortLabel: 'Science',
    title: 'Science & Philosophy',
    count: '6,400+',
  },
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_115139_0fc6bd3d-3631-4d26-ab9b-28293887dcc9.mp4',
    shortLabel: 'Sci-Fi',
    title: 'Space Opera',
    count: '3,100+',
  },
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4',
    shortLabel: 'History',
    title: 'World History',
    count: '9,800+',
  },
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4',
    shortLabel: 'Drama',
    title: 'Plays & Performance',
    count: '4,500+',
  },
]

function getFlex(index: number, activeIndex: number) {
  if (activeIndex === index) return 5
  return 0.65
}

function entranceDelay(index: number) {
  return (genres.length - 1 - index) * 0.1
}

type ExpandingGenreGalleryProps = {
  isInView: boolean
}

export default function ExpandingGenreGallery({ isInView }: ExpandingGenreGalleryProps) {
  const { openModal } = useDevelopmentModal()
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <>
      <div className="flex gap-3 overflow-x-auto pb-2 md:hidden">
        {genres.map((genre, index) => (
          <motion.button
            key={genre.title}
            type="button"
            onClick={openModal}
            initial={{ x: 80, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: 80, opacity: 0 }}
            transition={{
              duration: 0.6,
              delay: entranceDelay(index),
              ease: [0.4, 0, 0.2, 1],
            }}
            className="relative h-80 w-36 shrink-0 cursor-pointer overflow-hidden rounded-3xl text-left"
          >
            <LazyVideo
              className="absolute inset-0 h-full w-full object-cover"
              src={genre.video}
              rootMargin="150px 0px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
            <span
              className="absolute bottom-8 left-5 text-sm font-medium tracking-wide text-white"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              {genre.shortLabel}
            </span>
          </motion.button>
        ))}
      </div>

      <div
        className="hidden h-[520px] gap-3 md:flex"
        onMouseLeave={() => setActiveIndex(0)}
      >
        {genres.map((genre, index) => {
          const isExpanded = activeIndex === index

          return (
            <motion.button
              key={genre.title}
              type="button"
              onClick={openModal}
              onMouseEnter={() => setActiveIndex(index)}
              initial={{ x: 120, opacity: 0 }}
              animate={
                isInView
                  ? { x: 0, opacity: 1, flex: getFlex(index, activeIndex) }
                  : { x: 120, opacity: 0, flex: index === 0 ? 5 : 0.65 }
              }
              transition={{
                x: { duration: 0.7, delay: entranceDelay(index), ease: [0.4, 0, 0.2, 1] },
                opacity: { duration: 0.7, delay: entranceDelay(index), ease: [0.4, 0, 0.2, 1] },
                flex: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
              }}
              className="relative min-w-0 cursor-pointer overflow-hidden rounded-3xl text-left"
            >
              <LazyVideo
                className="absolute inset-0 h-full w-full object-cover"
                src={genre.video}
                rootMargin="150px 0px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />

              <span
                className={`absolute bottom-8 left-5 text-sm font-medium tracking-wide text-white transition-opacity duration-300 ${
                  isExpanded ? 'opacity-0' : 'opacity-100'
                }`}
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                {genre.shortLabel}
              </span>

              <div
                className={`absolute inset-x-0 bottom-0 flex items-end justify-between p-6 transition-opacity duration-300 ${
                  isExpanded ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">
                  {genre.title}
                </h3>
                <span className="liquid-glass shrink-0 rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-white/80">
                  {genre.count} titles
                </span>
              </div>
            </motion.button>
          )
        })}
      </div>
    </>
  )
}

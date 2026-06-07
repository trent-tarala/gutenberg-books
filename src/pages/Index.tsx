import { lazy, Suspense, useEffect, useRef } from 'react'
import { ArrowRight, BookOpen, Globe } from 'lucide-react'
import { InstagramIcon, TwitterIcon } from '../components/SocialIcons'
import CursorTrail from '../components/CursorTrail'
import Footer from '../components/Footer'
import LazyMount from '../components/LazyMount'
import { useDevelopmentModal } from '../context/DevelopmentModalContext'

const ServicesSection = lazy(() => import('../components/ServicesSection'))
const AboutSection = lazy(() => import('../components/AboutSection'))
const FeaturedVideoSection = lazy(() => import('../components/FeaturedVideoSection'))

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4'

function fadeOpacity(
  video: HTMLVideoElement,
  from: number,
  to: number,
  duration: number,
  onComplete?: () => void,
) {
  const start = performance.now()

  const animate = (now: number) => {
    const progress = Math.min((now - start) / duration, 1)
    video.style.opacity = String(from + (to - from) * progress)

    if (progress < 1) {
      requestAnimationFrame(animate)
    } else {
      onComplete?.()
    }
  }

  requestAnimationFrame(animate)
}

export default function Index() {
  const { openModal } = useDevelopmentModal()
  const heroRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let isFadingOut = false

    const handleCanPlay = () => {
      video.play()
      fadeOpacity(video, 0, 1, 500)
    }

    const handleTimeUpdate = () => {
      const remaining = video.duration - video.currentTime
      if (remaining <= 0.55 && remaining > 0 && !isFadingOut) {
        isFadingOut = true
        const currentOpacity = parseFloat(video.style.opacity || '1')
        fadeOpacity(video, currentOpacity, 0, 500)
      }
    }

    const handleEnded = () => {
      isFadingOut = false
      video.style.opacity = '0'

      setTimeout(() => {
        video.currentTime = 0
        video.play()
        fadeOpacity(video, 0, 1, 500)
      }, 100)
    }

    video.addEventListener('canplay', handleCanPlay)
    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('ended', handleEnded)

    return () => {
      video.removeEventListener('canplay', handleCanPlay)
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('ended', handleEnded)
    }
  }, [])

  return (
    <>
      <section
        ref={heroRef}
        className="relative flex min-h-screen flex-col overflow-hidden bg-black"
      >
        <CursorTrail containerRef={heroRef} />
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover object-bottom"
          src={HERO_VIDEO_URL}
          muted
          autoPlay
          playsInline
          preload="metadata"
          style={{ opacity: 0 }}
        />

        <nav className="relative z-20 px-6 py-6">
          <div className="liquid-glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-6 py-3">
            <div className="flex items-center">
              <BookOpen className="h-6 w-6 text-white" strokeWidth={1.5} />
              <span className="ml-2 text-lg font-semibold text-white">Gutenberg Index</span>
            </div>
            <div className="flex items-center gap-8">
              <div className="hidden items-center gap-8 md:flex">
                <button
                  type="button"
                  onClick={openModal}
                  className="cursor-pointer text-sm font-medium text-white/80 transition-colors hover:text-white"
                >
                  Genres
                </button>
                <button
                  type="button"
                  onClick={openModal}
                  className="cursor-pointer text-sm font-medium text-white/80 transition-colors hover:text-white"
                >
                  About
                </button>
                <button
                  type="button"
                  onClick={openModal}
                  className="cursor-pointer text-sm font-medium text-white/80 transition-colors hover:text-white"
                >
                  Library
                </button>
              </div>
              <button
                type="button"
                onClick={openModal}
                className="liquid-glass cursor-pointer rounded-full px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5"
              >
                Open app
              </button>
            </div>
          </div>
        </nav>

        <div className="relative z-10 flex flex-1 -translate-y-[20%] flex-col items-center justify-center px-6 py-12 text-center">
          <h1
            className="whitespace-nowrap pt-16 text-7xl tracking-tight text-white md:text-8xl lg:text-9xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Read them <em className="italic">all</em>.
          </h1>

          <button
            type="button"
            onClick={openModal}
            className="liquid-glass mt-10 flex w-full max-w-xl cursor-pointer items-center gap-3 rounded-full py-2 pl-6 pr-2 transition-colors hover:bg-white/5"
          >
            <span className="flex-1 text-left text-sm text-white/60">
              Browse 76,000+ free books
            </span>
            <span className="rounded-full bg-white p-3 text-black transition-opacity hover:opacity-90">
              <ArrowRight className="h-5 w-5" strokeWidth={2} />
            </span>
          </button>

          <p className="mt-6 max-w-md px-4 text-sm leading-relaxed text-white">
            The Gutenberg Index is a custom web app for exploring Project Gutenberg&apos;s full
            catalog — every title free, forever in the public domain.
          </p>

          <button
            type="button"
            onClick={openModal}
            className="liquid-glass mt-8 cursor-pointer rounded-full px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5"
          >
            Start reading
          </button>
        </div>

        <div className="relative z-10 flex justify-center gap-4 pb-12">
          <button
            type="button"
            onClick={openModal}
            className="liquid-glass cursor-pointer rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white"
          >
            <InstagramIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={openModal}
            className="liquid-glass cursor-pointer rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white"
          >
            <TwitterIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={openModal}
            className="liquid-glass cursor-pointer rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white"
          >
            <Globe className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </section>

      <LazyMount minHeight="720px">
        <Suspense fallback={null}>
          <ServicesSection />
        </Suspense>
      </LazyMount>
      <LazyMount minHeight="320px">
        <Suspense fallback={null}>
          <AboutSection />
        </Suspense>
      </LazyMount>
      <LazyMount minHeight="900px">
        <Suspense fallback={null}>
          <FeaturedVideoSection />
        </Suspense>
      </LazyMount>

      <Footer />
    </>
  )
}

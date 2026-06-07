import { useEffect, useRef, useState, type VideoHTMLAttributes } from 'react'

type LazyVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, 'src'> & {
  src: string
  rootMargin?: string
}

export default function LazyVideo({
  src,
  rootMargin = '200px 0px',
  className,
  ...props
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting)
      },
      { rootMargin, threshold: 0.15 },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [rootMargin])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isActive) {
      if (video.dataset.src !== src) {
        video.src = src
        video.dataset.src = src
      }
      void video.play().catch(() => {})
      return
    }

    video.pause()
  }, [isActive, src])

  return (
    <video
      ref={videoRef}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      {...props}
    />
  )
}

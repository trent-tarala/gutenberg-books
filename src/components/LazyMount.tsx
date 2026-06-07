import { useRef, type ReactNode } from 'react'
import { useInView } from 'framer-motion'

type LazyMountProps = {
  children: ReactNode
  minHeight?: string
  rootMargin?: string
}

export default function LazyMount({
  children,
  minHeight = '50vh',
  rootMargin = '300px 0px',
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null)
  const shouldRender = useInView(ref, {
    once: true,
    margin: rootMargin as `${number}px ${number}px`,
  })

  return (
    <div ref={ref} style={{ minHeight: shouldRender ? undefined : minHeight }}>
      {shouldRender ? children : null}
    </div>
  )
}

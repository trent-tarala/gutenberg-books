import { useEffect, useRef, type RefObject } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  decay: number
  size: number
  color: string
  glow: boolean
}

const GOLD_COLORS = [
  '212, 175, 55',
  '245, 215, 110',
  '201, 162, 39',
  '255, 230, 150',
  '184, 134, 11',
]

function spawnParticle(x: number, y: number): Particle {
  const glow = Math.random() < 0.12
  const color = GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)]

  return {
    x: x + (Math.random() - 0.5) * 10,
    y: y + (Math.random() - 0.5) * 10,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5 - 0.25,
    life: 1,
    decay: 0.012 + Math.random() * 0.018,
    size: glow ? 2.5 + Math.random() * 2 : 0.8 + Math.random() * 1.8,
    color,
    glow,
  }
}

type CursorTrailProps = {
  containerRef: RefObject<HTMLElement | null>
}

export default function CursorTrail({ containerRef }: CursorTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const rafRef = useRef(0)
  const isActiveRef = useRef(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (prefersReducedMotion || isCoarsePointer) return

    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const { width, height } = container.getBoundingClientRect()
      canvas.width = width
      canvas.height = height
    }

    resize()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    const toLocalCoords = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect()
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      }
    }

    const addParticles = (x: number, y: number) => {
      particlesRef.current.push(spawnParticle(x, y))
      if (Math.random() < 0.45) {
        particlesRef.current.push(spawnParticle(x, y))
      }

      if (particlesRef.current.length > 90) {
        particlesRef.current.splice(0, particlesRef.current.length - 90)
      }
    }

    const handleMove = (event: MouseEvent) => {
      if (!isActiveRef.current) return
      const { x, y } = toLocalCoords(event.clientX, event.clientY)
      addParticles(x, y)
    }

    const handleEnter = () => {
      isActiveRef.current = true
    }

    const handleLeave = () => {
      isActiveRef.current = false
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.life -= particle.decay
        if (particle.life <= 0) return false

        particle.x += particle.vx
        particle.y += particle.vy
        particle.vx *= 0.98
        particle.vy = particle.vy * 0.98 - 0.006

        const alpha = particle.life * (particle.glow ? 0.55 : 0.38)

        if (particle.glow) {
          const gradient = ctx.createRadialGradient(
            particle.x,
            particle.y,
            0,
            particle.x,
            particle.y,
            particle.size * 3,
          )
          gradient.addColorStop(0, `rgba(${particle.color}, ${alpha})`)
          gradient.addColorStop(1, `rgba(${particle.color}, 0)`)
          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle = `rgba(${particle.color}, ${alpha})`
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()

        return true
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    container.addEventListener('mouseenter', handleEnter)
    container.addEventListener('mouseleave', handleLeave)
    container.addEventListener('mousemove', handleMove)
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      resizeObserver.disconnect()
      container.removeEventListener('mouseenter', handleEnter)
      container.removeEventListener('mouseleave', handleLeave)
      container.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [containerRef])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10"
      aria-hidden="true"
    />
  )
}

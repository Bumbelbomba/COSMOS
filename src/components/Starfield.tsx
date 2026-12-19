import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  size: number
  alpha: number
  speed: number
  phase: number
  depth: number
  warm: boolean
}

interface Shooter {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
}

function makeSprite(rgb: string): HTMLCanvasElement {
  const sprite = document.createElement('canvas')
  sprite.width = 32
  sprite.height = 32
  const ctx = sprite.getContext('2d')
  if (ctx) {
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    gradient.addColorStop(0, 'rgba(255,255,255,1)')
    gradient.addColorStop(0.22, `rgba(${rgb},0.95)`)
    gradient.addColorStop(0.55, `rgba(${rgb},0.28)`)
    gradient.addColorStop(1, `rgba(${rgb},0)`)
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 32, 32)
  }
  return sprite
}

/**
 * Fixed, low-cost starfield. Uses a pre-rendered sprite (one gradient, drawn
 * hundreds of times), caps to ~30 fps and falls back to a single static frame
 * when the visitor prefers reduced motion.
 */
export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const spriteCool = makeSprite('190,214,255')
    const spriteWarm = makeSprite('255,224,178')

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduced = motionQuery.matches
    let width = window.innerWidth
    let height = window.innerHeight
    let stars: Star[] = []
    let raf = 0
    let last = 0
    let nextShooter = 0
    let shooters: Shooter[] = []
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const seed = () => {
      const count = Math.min(220, Math.max(80, Math.floor((width * height) / 9500)))
      stars = Array.from({ length: count }, () => {
        const big = Math.random() < 0.08
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          size: big ? 1.9 + Math.random() * 1.2 : 0.55 + Math.random() * 1.1,
          alpha: big ? 0.75 + Math.random() * 0.25 : 0.25 + Math.random() * 0.5,
          speed: 0.35 + Math.random() * 1.5,
          phase: Math.random() * Math.PI * 2,
          depth: 0.3 + Math.random() * 1.7,
          warm: Math.random() < 0.24,
        }
      })
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      if (reduced) draw(performance.now(), 0, false)
    }

    const draw = (timeMs: number, dt: number, animate: boolean) => {
      const time = timeMs / 1000
      ctx.clearRect(0, 0, width, height)

      if (animate) {
        pointer.x += (pointer.tx - pointer.x) * 0.045
        pointer.y += (pointer.ty - pointer.y) * 0.045
      }

      ctx.globalCompositeOperation = 'lighter'

      for (const star of stars) {
        const twinkle = animate ? 0.62 + 0.38 * Math.sin(time * star.speed * 1.4 + star.phase) : 1
        const px = star.x + pointer.x * star.depth * 14
        const py = star.y + pointer.y * star.depth * 14
        const radius = star.size * 3.2
        ctx.globalAlpha = Math.max(0, Math.min(1, star.alpha * twinkle))
        ctx.drawImage(star.warm ? spriteWarm : spriteCool, px - radius, py - radius, radius * 2, radius * 2)
      }

      if (animate) {
        if (timeMs > nextShooter) {
          const startX = width * (0.25 + Math.random() * 0.7)
          const startY = height * (0.04 + Math.random() * 0.38)
          const speed = 520 + Math.random() * 240
          const angle = Math.PI * (0.68 + Math.random() * 0.16)
          shooters.push({
            x: startX,
            y: startY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            maxLife: 0.9 + Math.random() * 0.5,
          })
          nextShooter = timeMs + 5200 + Math.random() * 6500
        }

        for (const shooter of shooters) {
          shooter.life += dt
          shooter.x += shooter.vx * dt
          shooter.y += shooter.vy * dt
          const fade = Math.max(0, 1 - shooter.life / shooter.maxLife)
          const tailX = shooter.x - shooter.vx * 0.12
          const tailY = shooter.y - shooter.vy * 0.12
          const gradient = ctx.createLinearGradient(shooter.x, shooter.y, tailX, tailY)
          gradient.addColorStop(0, `rgba(255,241,214,${0.85 * fade})`)
          gradient.addColorStop(1, 'rgba(255,241,214,0)')
          ctx.globalAlpha = 1
          ctx.strokeStyle = gradient
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.moveTo(shooter.x, shooter.y)
          ctx.lineTo(tailX, tailY)
          ctx.stroke()
        }
        shooters = shooters.filter((s) => s.life < s.maxLife)
      }

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }

    const frame = (timeMs: number) => {
      raf = requestAnimationFrame(frame)
      if (timeMs - last < 32) return
      const dt = Math.min(0.05, (timeMs - last) / 1000)
      last = timeMs
      draw(timeMs, dt, true)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      shooters = []
      if (reduced) {
        pointer.x = 0
        pointer.y = 0
        draw(performance.now(), 0, false)
        return
      }
      last = performance.now()
      nextShooter = last + 2800
      raf = requestAnimationFrame(frame)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (reduced) return
      pointer.tx = (event.clientX / width - 0.5) * 2
      pointer.ty = (event.clientY / height - 0.5) * 2
    }

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }

    const onMotionChange = () => {
      reduced = motionQuery.matches
      start()
    }

    resize()
    start()

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}

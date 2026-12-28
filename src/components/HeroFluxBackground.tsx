import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const FluxLines = lazy(() => import('./reactbits/FluxLines'))

const FLUX_COLORS = [
  '#7400b8',
  '#6930c3',
  '#5e60ce',
  '#5390d9',
  '#4ea8de',
  '#48bfe3',
  '#56cfe1',
  '#64dfdf',
  '#72efdd',
  '#80ffdb',
]

const HeroFluxBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const [inView, setInView] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const node = containerRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setTimeout(() => setMounted(true), 80)
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-ink"
    >
      {!reduceMotion && mounted ? (
        <Suspense fallback={null}>
          <div className="absolute inset-0">
            <FluxLines
              backgroundColor="#0a0a0a"
              colors={FLUX_COLORS}
              transparent={false}
              paused={!inView}
              speed={0.52}
              scale={1.45}
              turbulence={1.05}
              fluidity={0.09}
              rimWidth={0.36}
              sharpness={2.1}
              shimmer={1.05}
              glow={2.1}
              lineWidth={1.5}
              opacity={0.62}
              mouseInteraction={false}
              flowDirection="down"
              className="h-full w-full"
            />
          </div>
        </Suspense>
      ) : null}

      {/* Fundido lateral para asegurar el contraste del texto sin tapar las líneas. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.66)_26%,rgba(10,10,10,0.22)_52%,rgba(10,10,10,0.02)_76%,transparent_100%)] max-lg:bg-[linear-gradient(180deg,rgba(10,10,10,0.68)_0%,rgba(10,10,10,0.32)_45%,rgba(10,10,10,0.66)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
    </div>
  )
}

export default HeroFluxBackground

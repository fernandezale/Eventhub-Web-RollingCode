import { lazy, Suspense, useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const LightTunnel = lazy(() => import('./reactbits/LightTunnel'))

// Colores tomados de la paleta violeta → cian → menta de FluxLines.
const LIGHT_TUNNEL_COLORS = {
  cable: '#5e60ce',
  pulse: '#80ffdb',
  tunnel: '#6930c3',
}

const HeroLightTunnelBackground = () => {
  const reduceMotion = usePrefersReducedMotion()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setTimeout(() => setMounted(true), 80)
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-ink"
    >
      {!reduceMotion && mounted ? (
        <Suspense fallback={null}>
          <div className="absolute inset-0">
            <LightTunnel
              cableColor={LIGHT_TUNNEL_COLORS.cable}
              pulseColor={LIGHT_TUNNEL_COLORS.pulse}
              tunnelColor={LIGHT_TUNNEL_COLORS.tunnel}
              tunnelOpacity={0.18}
              speed={0.1}
              flowDirection="inward"
              pulseSpeed={2}
              pulseLength={0.28}
              pulseBlend={0.6}
              pulseWidth={1}
              pulseDensity={0.5}
              cableCount={56}
              thickness={0.35}
              rimWidth={0.15}
              waviness={0.3}
              sway={0.5}
              bend={0.4}
              size={1.1}
              glow={1}
              brightness={1}
              opacity={0.8}
              mouseInteraction={false}
              clickSurge={false}
              intro
              className="h-full w-full"
            />
          </div>
        </Suspense>
      ) : null}

      {/* Fundido lateral para asegurar el contraste del texto sin tapar las luces. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.66)_26%,rgba(10,10,10,0.22)_52%,rgba(10,10,10,0.02)_76%,transparent_100%)] max-lg:bg-[linear-gradient(180deg,rgba(10,10,10,0.68)_0%,rgba(10,10,10,0.32)_45%,rgba(10,10,10,0.66)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
    </div>
  )
}

export default HeroLightTunnelBackground

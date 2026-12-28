import { Link } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, Ticket01Icon } from '@hugeicons/core-free-icons'
import logo from '../assets/TICKETO-LOGO.png'

function Page404() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-ink text-fg">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-violet-deep/20 blur-[140px]" />
        <div className="absolute right-[-10%] bottom-[-20%] h-[26rem] w-[26rem] rounded-full bg-cyan-accent/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <header className="mx-auto flex w-full max-w-7xl items-center px-4 py-7 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2.5 rounded-lg">
          <img src={logo} alt="" className="size-9 object-contain" />
          <span className="font-display text-lg font-extrabold tracking-tight">
            Ticketo
          </span>
        </Link>
      </header>

      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
        <div className="relative">
          <p
            aria-hidden="true"
            className="select-none font-display text-[clamp(7rem,24vw,14rem)] leading-[0.8] font-extrabold tracking-[-0.08em] text-transparent"
            style={{ WebkitTextStroke: '1.5px rgba(86, 207, 225, 0.45)' }}
          >
            404
          </p>
          <span className="absolute top-1/2 left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-aqua-accent/40 bg-ink/90 px-4 py-2 text-xs font-bold tracking-widest whitespace-nowrap text-aqua-accent uppercase">
            <HugeiconsIcon icon={Ticket01Icon} size={15} strokeWidth={1.8} />
            Fuera de cartel
          </span>
        </div>

        <h1 className="mt-8 font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-balance sm:text-5xl">
          Esta página no existe.
        </h1>

        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          El enlace cambió de lugar o nunca estuvo acá. Volvé al inicio para
          seguir explorando la cartelera.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-violet-deep px-6 text-sm font-semibold text-fg transition-colors hover:bg-violet-mid"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={17} strokeWidth={1.8} />
            Volver al inicio
          </Link>
          <Link
            to="/#eventos"
            className="inline-flex h-12 items-center rounded-full border border-line bg-surface/70 px-6 text-sm font-semibold text-fg transition-colors hover:border-aqua-accent/60 hover:text-aqua-accent"
          >
            Ver eventos
          </Link>
        </div>

        <p className="mt-12 text-sm text-muted/80">
          Ticketo — Entradas para eventos.
        </p>
      </section>
    </main>
  )
}

export default Page404

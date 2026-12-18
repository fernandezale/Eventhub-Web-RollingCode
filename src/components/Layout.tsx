import { Outlet } from "react-router"
import Footer from "./Footer"
import Navbar, { type ViewerRole } from "./Navbar"

type LayoutProps = {
  role?: ViewerRole
}

const Layout = ({ role = "visitor" }: LayoutProps) => {
  return (
    <div className="flex min-h-dvh flex-col bg-slate-950 text-slate-100 antialiased">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-emerald-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-300"
      >
        Saltar al contenido
      </a>

      <Navbar role={role} />

      <main
        id="contenido"
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        <Outlet />
      </main>

      <Footer role={role} />
    </div>
  )
}

export default Layout

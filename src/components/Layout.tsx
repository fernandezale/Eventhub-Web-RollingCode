import { Outlet } from "react-router"
import { useState } from "react"
import Footer from "./Footer"
import Navbar from "./Navbar"
import Login from "./Login"
import { useAuth } from "../context/auth"

const Layout = () => {
  const { user, logout, login } = useAuth()
  const [isLoginOpen, setIsLoginOpen] = useState(false)

  const navbarRole = user ? user.role : "visitor"

  const handleLoginSubmit = async (credentials: {
    email: string
    password: string
  }) => {
    await login(credentials.email, credentials.password)
    setIsLoginOpen(false)
  }

  const handleLogout = async () => {
    await logout()
  }

  return (
    <div className="flex min-h-dvh flex-col bg-slate-950 text-slate-100 antialiased">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-emerald-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-300"
      >
        Saltar al contenido
      </a>

      <Navbar
        role={navbarRole}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogoutClick={handleLogout}
      />

      {isLoginOpen && (
        <Login
          onClose={() => setIsLoginOpen(false)}
          onSubmit={handleLoginSubmit}
        />
      )}

      <main
        id="contenido"
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        <Outlet />
      </main>

      <Footer role={navbarRole} />
    </div>
  )
}

export default Layout

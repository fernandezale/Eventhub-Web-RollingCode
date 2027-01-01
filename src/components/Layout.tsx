import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router'
import Footer from './Footer'
import Navbar from './Navbar'
import Login from './Login'
import Register from './Register'
import VerificationCode from './VerificationCode'
import ConciergeChat from './ConciergeChat'
import type { RegisterCredentials } from './Register'
import type { VerificationCredentials } from './VerificationCode'
import { useAuth } from '../context/auth'

const Layout = () => {
  const { user, logout, login, register, verifyEmail } = useAuth()
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isRegisterOpen, setIsRegisterOpen] = useState(false)
  const [isVerificationOpen, setIsVerificationOpen] = useState(false)
  const [verificationEmail, setVerificationEmail] = useState('')
  const [notice, setNotice] = useState('')
  const [redirectAfterAuth, setRedirectAfterAuth] = useState<string | null>(null)
  const navigate = useNavigate()

  const navbarRole = user ? user.role : 'visitor'

  const openLogin = (redirectTo?: string) => {
    setNotice('')
    setRedirectAfterAuth(redirectTo ?? null)
    setIsLoginOpen(true)
  }

  const closeLogin = () => {
    setIsLoginOpen(false)
    setRedirectAfterAuth(null)
  }

  const closeRegister = () => {
    setIsRegisterOpen(false)
    setRedirectAfterAuth(null)
  }

  const closeVerification = () => {
    setIsVerificationOpen(false)
    setRedirectAfterAuth(null)
  }

  const handleLoginSubmit = async (credentials: { email: string; password: string }) => {
    await login(credentials.email, credentials.password)
    setIsLoginOpen(false)
    setNotice('')
    const destination = redirectAfterAuth
    setRedirectAfterAuth(null)
    if (destination) navigate(destination)
  }

  const handleLogout = async () => {
    await logout()
  }

  const handleRegisterSubmit = async (credentials: RegisterCredentials) => {
    await register(credentials)
    setIsRegisterOpen(false)
    setVerificationEmail(credentials.email)
    setIsVerificationOpen(true)
  }

  const handleVerifySubmit = async (credentials: VerificationCredentials) => {
    await verifyEmail(credentials)
    setIsVerificationOpen(false)
    setVerificationEmail(credentials.email)
    setNotice('Email verificado. Ya podés iniciar sesión.')
    setIsLoginOpen(true)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-ink text-fg antialiased">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-70 focus:rounded-full focus:bg-aqua-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Saltar al contenido
      </a>

      <Navbar
        role={navbarRole}
        username={user?.username}
        onLoginClick={() => openLogin()}
        onLogoutClick={handleLogout}
      />

      {isLoginOpen ? (
        <Login
          notice={notice}
          onClose={closeLogin}
          onSubmit={handleLoginSubmit}
          onRegister={() => {
            setIsLoginOpen(false)
            setIsRegisterOpen(true)
          }}
        />
      ) : null}

      {isRegisterOpen ? (
        <Register
          onClose={closeRegister}
          onSubmit={handleRegisterSubmit}
          onLogin={() => {
            setIsRegisterOpen(false)
            setIsLoginOpen(true)
          }}
        />
      ) : null}

      {isVerificationOpen ? (
        <VerificationCode
          onClose={closeVerification}
          onSubmit={handleVerifySubmit}
          onLogin={() => {
            setIsVerificationOpen(false)
            setNotice('Ingresá con tu email y contraseña para continuar.')
            setIsLoginOpen(true)
          }}
          defaultEmail={verificationEmail}
        />
      ) : null}

      <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet context={{ openLogin }} />
      </main>

      <Footer role={navbarRole} />

      <ConciergeChat />
    </div>
  )
}

export default Layout

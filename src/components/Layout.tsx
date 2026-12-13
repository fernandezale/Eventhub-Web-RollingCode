import { Outlet } from "react-router"

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navbar o Header*/}
      <header>
        {/* Navbar */}
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      {/* Footer */}
      <footer>
        {/* Footer */}
      </footer>
    </div>
  )
}

export default Layout
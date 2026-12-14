import { Routes, Route } from "react-router"
import Layout from "../components/Layout"
import Home from "../pages/Home"
import Admin from "../pages/Admin"

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="admin" element={<Admin />} />
        {/* demás rutas */}
      </Route>
    </Routes>
  )
}
import { Routes, Route } from "react-router"
import Layout from "../components/Layout"
import Home from "../pages/Home"
import Page404 from "../pages/page404"

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        {/* demás rutas */}
      </Route>

       <Route path="*" element={<Page404 />} />
    </Routes>
  )
}
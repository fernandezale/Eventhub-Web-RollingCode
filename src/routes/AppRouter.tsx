import { Routes, Route } from "react-router"
import Layout from "../components/Layout"
import Home from "../pages/Home"
import Page404 from "../pages/page404"
import Admin from "../pages/Admin"
import { ProtectedRoute } from "../components/ProtectedRoute"

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="admin"
          element={
            <ProtectedRoute allowedRoles={['organizador', 'superAdmin']}>
              <Admin />
            </ProtectedRoute>
          }
        />
        {/* demás rutas */}
      </Route>

       <Route path="*" element={<Page404 />} />
    </Routes>
  )
}
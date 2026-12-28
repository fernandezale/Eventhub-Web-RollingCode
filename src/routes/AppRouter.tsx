import { Routes, Route } from "react-router"
import Layout from "../components/Layout"
import Home from "../pages/Home"
import Panel from "../pages/Panel"
import Page404 from "../pages/page404"
import Admin from "../pages/Admin"
import EventDetailPage from "../pages/EventDetailPage"
import { ProtectedRoute } from "../components/ProtectedRoute"

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="eventos/:id" element={<EventDetailPage />} />
        <Route
          path="panel"
          element={
            <ProtectedRoute allowedRoles={['cliente', 'organizador', 'superAdmin']}>
              <Panel />
            </ProtectedRoute>
          }
        />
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
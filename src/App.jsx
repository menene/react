import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './pages/Layout'
import Home from './pages/Home'
import Productos from './pages/Productos'
import ProductoDetalle from './pages/ProductoDetalle'
import Usuarios from './pages/Usuarios'
import UsuarioDetalle from './pages/UsuarioDetalle'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout envuelve todas las rutas — renderiza el <Outlet /> */}
        <Route path="/" element={<Layout />}>

          {/* Ruta índice — se activa cuando el path es exactamente "/" */}
          <Route index element={<Home />} />

          {/* Rutas de productos */}
          <Route path="productos"     element={<Productos />} />
          <Route path="productos/:id" element={<ProductoDetalle />} />

          {/* Rutas de usuarios */}
          <Route path="usuarios"     element={<Usuarios />} />
          <Route path="usuarios/:id" element={<UsuarioDetalle />} />

          {/* Wildcard — captura cualquier ruta no definida */}
          <Route path="*" element={<NotFound />} />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { LangProvider } from './context/LangContext'
import Layout from './pages/Layout'
import Home from './pages/Home'
import Productos from './pages/Productos'
import ProductoDetalle from './pages/ProductoDetalle'
import Usuarios from './pages/Usuarios'
import UsuarioDetalle from './pages/UsuarioDetalle'
import Contexto from './pages/Contexto'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="productos" element={<Productos />} />
              <Route path="productos/:id" element={<ProductoDetalle />} />
              <Route path="usuarios" element={<Usuarios />} />
              <Route path="usuarios/:id" element={<UsuarioDetalle />} />
              <Route path="contexto" element={<Contexto />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LangProvider>
    </ThemeProvider>
  )
}

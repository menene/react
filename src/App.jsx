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
import Tienda from './pages/Tienda'
import NotFound from './pages/NotFound'
import HooksHub from './pages/HooksHub'
import UseState from './pages/hooks/UseState'
import UseEffect from './pages/hooks/UseEffect'
import UseRef from './pages/hooks/UseRef'
import UseContextHook from './pages/hooks/UseContextHook'
import UseReducer from './pages/hooks/UseReducer'
import UseMemo from './pages/hooks/UseMemo'
import UseCallback from './pages/hooks/UseCallback'
import UseCustomHook from './pages/hooks/UseCustomHook'

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HooksHub />} />
              <Route path="productos" element={<Productos />} />
              <Route path="productos/:id" element={<ProductoDetalle />} />
              <Route path="usuarios" element={<Usuarios />} />
              <Route path="usuarios/:id" element={<UsuarioDetalle />} />
              <Route path="contexto" element={<Contexto />} />
              <Route path="hooks" element={<HooksHub />} />
              <Route path="tienda" element={<Tienda />} />
              <Route path="hooks/use-state" element={<UseState />} />
              <Route path="hooks/use-effect" element={<UseEffect />} />
              <Route path="hooks/use-ref" element={<UseRef />} />
              <Route path="hooks/use-context" element={<UseContextHook />} />
              <Route path="hooks/use-reducer" element={<UseReducer />} />
              <Route path="hooks/use-memo" element={<UseMemo />} />
              <Route path="hooks/use-callback" element={<UseCallback />} />
              <Route path="hooks/custom" element={<UseCustomHook />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LangProvider>
    </ThemeProvider>
  )
}

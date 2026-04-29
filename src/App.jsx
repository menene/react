import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { LangProvider } from './context/LangContext'
import Layout from './pages/Layout'
import ReducersHub from './pages/ReducersHub'
import Intro from './pages/reducers/Intro'
import Patrones from './pages/reducers/Patrones'
import GestorTareas from './pages/GestorTareas'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<ReducersHub />} />
              <Route path="reducers" element={<ReducersHub />} />
              <Route path="reducers/intro" element={<Intro />} />
              <Route path="reducers/patrones" element={<Patrones />} />
              <Route path="tareas" element={<GestorTareas />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LangProvider>
    </ThemeProvider>
  )
}

import { useState } from 'react'
import SeccionGaleria from './sections/SeccionGaleria'
import SeccionPropsEditor from './sections/SeccionPropsEditor'
import SeccionEventos from './sections/SeccionEventos'
import SeccionTareas from './sections/SeccionTareas'
import SeccionCarrito from './sections/SeccionCarrito'

const SECCIONES = [
  { id: 'galeria',  label: 'Galería',          componente: SeccionGaleria },
  { id: 'props',    label: 'Editor de Props',   componente: SeccionPropsEditor },
  { id: 'eventos',  label: 'Eventos',           componente: SeccionEventos },
  { id: 'tareas',   label: 'Gestor de Tareas',  componente: SeccionTareas },
  { id: 'carrito',  label: 'Carrito',           componente: SeccionCarrito },
]

export default function App() {
  const [activa, setActiva] = useState('galeria')

  const SeccionActiva = SECCIONES.find(s => s.id === activa)?.componente

  return (
    <div className="app">
      <header className="header">
        <h1>React — Introducción</h1>
        <p>Semestre 01, 2026</p>
      </header>

      <nav className="nav">
        {SECCIONES.map(seccion => (
          <button
            key={seccion.id}
            className={`nav-btn ${activa === seccion.id ? 'activa' : ''}`}
            onClick={() => setActiva(seccion.id)}
          >
            {seccion.label}
          </button>
        ))}
      </nav>

      <main className="main">
        {SeccionActiva && <SeccionActiva />}
      </main>
    </div>
  )
}

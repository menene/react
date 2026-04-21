import { useState, useEffect } from 'react'
import TarjetaUsuario from './TarjetaUsuario'

// Datos mock — en ramas futuras esto vendrá de una API real
const USUARIOS = [
  { id: 1, nombre: 'Ana García',   email: 'ana@uvg.edu.gt',    rol: 'Estudiante' },
  { id: 2, nombre: 'Carlos López', email: 'carlos@uvg.edu.gt', rol: 'Instructor' },
  { id: 3, nombre: 'María Pérez',  email: 'maria@uvg.edu.gt',  rol: 'Estudiante' },
]

// Componente contenedor: maneja la lógica de carga y delega la
// presentación a TarjetaUsuario (componente presentacional).
function PerfilUsuario({ userId }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    setCargando(true)
    // Simulamos una llamada a API con un timeout
    const timer = setTimeout(() => {
      const encontrado = USUARIOS.find(u => u.id === userId) ?? null
      setUsuario(encontrado)
      setCargando(false)
    }, 600)

    return () => clearTimeout(timer)
  }, [userId])

  if (cargando) {
    return <p style={{ color: 'var(--gris)', fontStyle: 'italic' }}>Cargando perfil...</p>
  }

  if (!usuario) {
    return <p style={{ color: 'var(--rojo)' }}>Usuario no encontrado.</p>
  }

  return (
    <TarjetaUsuario
      nombre={usuario.nombre}
      email={usuario.email}
      rol={usuario.rol}
    />
  )
}

export default PerfilUsuario

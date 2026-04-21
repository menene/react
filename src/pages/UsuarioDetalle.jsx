import { useParams, useNavigate, Link } from 'react-router-dom'
import { USUARIOS } from '../tabla/datos'

const ROL_COLOR = {
  Estudiante:  { bg: '#eff6ff', color: '#2563eb' },
  Instructor:  { bg: '#f0fdf4', color: '#16a34a' },
  Auxiliar:    { bg: '#fefce8', color: '#ca8a04' },
  Coordinador: { bg: '#fdf2f8', color: '#9333ea' },
}

export default function UsuarioDetalle() {
  const { id }   = useParams()
  const navigate = useNavigate()
  const usuario  = USUARIOS.find(u => u.id === Number(id))

  // Navegación entre usuarios (anterior / siguiente)
  const idx      = USUARIOS.findIndex(u => u.id === Number(id))
  const anterior = USUARIOS[idx - 1]
  const siguiente = USUARIOS[idx + 1]

  if (!usuario) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👤</div>
        <h2 style={{ marginBottom: '0.5rem' }}>Usuario no encontrado</h2>
        <p style={{ color: 'var(--gris)', marginBottom: '1.5rem' }}>
          No existe un usuario con ID <code>{id}</code>
        </p>
        <Link to="/usuarios" className="btn primario">Ver todos los usuarios</Link>
      </div>
    )
  }

  const colores = ROL_COLOR[usuario.rol] ?? { bg: 'var(--gris-claro)', color: 'var(--gris)' }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Breadcrumb */}
      <nav style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gris)' }}>
        <Link to="/usuarios" style={{ color: 'var(--azul)', textDecoration: 'none' }}>Usuarios</Link>
        <span>/</span>
        <span style={{ color: 'var(--gris-oscuro)' }}>{usuario.nombre}</span>
      </nav>

      {/* Perfil */}
      <div style={{
        background: 'white', border: '1px solid var(--borde)',
        borderRadius: 'var(--radio)', padding: '2rem',
        display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap',
      }}>
        {/* Avatar grande */}
        <div style={{
          width: '80px', height: '80px', borderRadius: '50%', flexShrink: 0,
          background: colores.bg, color: colores.color,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: '700', fontSize: '2rem',
          border: `3px solid ${colores.color}22`,
        }}>
          {usuario.nombre.charAt(0)}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ marginBottom: '0.5rem' }}>
            <span style={{
              padding: '0.2rem 0.7rem', borderRadius: '9999px',
              fontSize: '0.75rem', fontWeight: '600',
              background: colores.bg, color: colores.color,
            }}>
              {usuario.rol}
            </span>
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.25rem' }}>{usuario.nombre}</h1>
          <p style={{ color: 'var(--gris)', fontSize: '0.9rem' }}>{usuario.email}</p>
        </div>

        <button className="btn secundario" onClick={() => navigate(-1)}>← Volver</button>
      </div>

      {/* Datos académicos */}
      <div style={{ background: 'white', border: '1px solid var(--borde)', borderRadius: 'var(--radio)', overflow: 'hidden' }}>
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--borde)', fontWeight: '600', fontSize: '0.9rem' }}>
          Datos académicos
        </div>
        <table className="tabla">
          <tbody>
            {[
              { label: 'Carnet',    valor: usuario.carnet },
              { label: 'Carrera',   valor: usuario.carrera },
              { label: 'Semestre',  valor: usuario.semestre ? `${usuario.semestre}° semestre` : 'N/A' },
              { label: 'Correo',    valor: usuario.email },
            ].map(({ label, valor }) => (
              <tr key={label}>
                <td style={{ fontWeight: '500', width: '130px', color: 'var(--gris)' }}>{label}</td>
                <td style={{ fontFamily: label === 'Carnet' ? 'var(--fuente-mono)' : 'inherit' }}>{valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Navegación entre usuarios — useNavigate con ruta absoluta */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
        {anterior ? (
          <button className="btn secundario" onClick={() => navigate(`/usuarios/${anterior.id}`)}>
            ← {anterior.nombre}
          </button>
        ) : <div />}
        {siguiente && (
          <button className="btn secundario" onClick={() => navigate(`/usuarios/${siguiente.id}`)}>
            {siguiente.nombre} →
          </button>
        )}
      </div>

    </div>
  )
}

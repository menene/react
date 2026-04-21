import { Link, useSearchParams } from 'react-router-dom'
import { USUARIOS } from '../tabla/datos'

const ROLES = ['Todos', ...new Set(USUARIOS.map(u => u.rol))]

const ROL_COLOR = {
  Estudiante:  { bg: '#eff6ff', color: '#2563eb' },
  Instructor:  { bg: '#f0fdf4', color: '#16a34a' },
  Auxiliar:    { bg: '#fefce8', color: '#ca8a04' },
  Coordinador: { bg: '#fdf2f8', color: '#9333ea' },
}

export default function Usuarios() {
  const [params, setParams] = useSearchParams()

  const busqueda = params.get('busqueda') ?? ''
  const rol      = params.get('rol')      ?? 'Todos'

  function setParam(key, value) {
    setParams(prev => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    })
  }

  const filtrados = USUARIOS.filter(u => {
    const matchNombre = u.nombre.toLowerCase().includes(busqueda.toLowerCase())
      || u.email.toLowerCase().includes(busqueda.toLowerCase())
    const matchRol    = rol === 'Todos' || u.rol === rol
    return matchNombre && matchRol
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: '700' }}>Usuarios</h1>
        <span style={{ fontSize: '0.85rem', color: 'var(--gris)' }}>
          {filtrados.length} de {USUARIOS.length}
        </span>
      </div>

      {/* Filtros */}
      <div className="filtros">
        <input
          className="input"
          style={{ maxWidth: '240px' }}
          placeholder="Buscar nombre o email..."
          value={busqueda}
          onChange={e => setParam('busqueda', e.target.value)}
        />
        <div style={{ display: 'flex', gap: '0.375rem' }}>
          {ROLES.map(r => (
            <button
              key={r}
              className={`btn ${rol === r ? 'primario' : 'secundario'}`}
              style={{ fontSize: '0.8rem', padding: '0.375rem 0.75rem' }}
              onClick={() => setParam('rol', r === 'Todos' ? '' : r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {filtrados.map(u => {
          const colores = ROL_COLOR[u.rol] ?? { bg: 'var(--gris-claro)', color: 'var(--gris)' }
          return (
            <Link
              key={u.id}
              to={`/usuarios/${u.id}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '1rem 1.25rem',
                background: 'white', border: '1px solid var(--borde)', borderRadius: 'var(--radio)',
                transition: 'box-shadow 0.15s, border-color 0.15s',
                cursor: 'pointer',
              }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'; e.currentTarget.style.borderColor = 'var(--azul-borde)' }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--borde)' }}
              >
                {/* Avatar */}
                <div style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: colores.bg, color: colores.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: '700', fontSize: '1.1rem', flexShrink: 0,
                }}>
                  {u.nombre.charAt(0)}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{u.nombre}</div>
                  <div style={{ color: 'var(--gris)', fontSize: '0.85rem' }}>{u.email}</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                  <span style={{
                    padding: '0.2rem 0.6rem', borderRadius: '9999px',
                    fontSize: '0.75rem', fontWeight: '600',
                    background: colores.bg, color: colores.color,
                  }}>
                    {u.rol}
                  </span>
                  {u.carnet && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--gris)', fontFamily: 'var(--fuente-mono)' }}>
                      {u.carnet}
                    </span>
                  )}
                </div>

                <span style={{ color: 'var(--gris)', fontSize: '1rem' }}>›</span>
              </div>
            </Link>
          )
        })}
      </div>

    </div>
  )
}

import { Link } from 'react-router-dom'

const SECCIONES = [
  {
    path: '/reducers/intro',
    icon: '🧱',
    titulo: 'Anatomía del reducer',
    desc: 'Qué es un reducer, cómo se estructura y cuándo elegirlo sobre useState. Comparación lado a lado.',
  },
  {
    path: '/reducers/patrones',
    icon: '🔧',
    titulo: 'Patrones comunes',
    desc: 'Estado de formulario complejo, patrón async (loading/success/error) y undo/redo con historial.',
  },
  {
    path: '/tareas',
    icon: '✅',
    titulo: 'Gestor de Tareas',
    desc: 'Caso práctico completo: un task manager con filtros, prioridades y estado global en un solo reducer.',
  },
]

export default function ReducersHub() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)',
        borderRadius: 'var(--radio)',
        padding: '2.5rem',
        color: 'white',
      }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          useReducer
        </h1>
        <p style={{ opacity: 0.85, fontSize: '1rem', maxWidth: 560, lineHeight: 1.6 }}>
          Gestiona estado complejo con una función pura predecible.
          Separa <em>qué pasó</em> (acción) de <em>cómo cambia el estado</em> (reducer).
        </p>
      </div>

      {/* El problema que resuelve */}
      <div>
        <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
          El problema que resuelve
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="callout error">
            <strong>Con useState:</strong> múltiples <code>setState</code> dispersos, difícil saber qué cambió ni por qué. Las transiciones de estado se vuelven implícitas.
          </div>
          <div className="callout ok">
            <strong>Con useReducer:</strong> todas las transiciones pasan por un solo lugar — el reducer. Cada cambio tiene un nombre (<em>acción</em>) y es trazable.
          </div>
        </div>
        <pre className="codigo" style={{ marginTop: '1rem' }}>{`// useState — lógica dispersa en los handlers
const [loading, setLoading] = useState(false)
const [data, setData]       = useState(null)
const [error, setError]     = useState(null)
setLoading(true); setData(null); setError(null)   // ¿qué está pasando?

// useReducer — transición explícita con nombre
dispatch({ type: 'FETCH_START' })                 // intención clara`}</pre>
      </div>

      {/* Secciones */}
      <div>
        <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
          Contenido
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {SECCIONES.map(({ path, icon, titulo, desc }) => (
            <Link key={path} to={path} className="quick-card">
              <div className="quick-icon">{icon}</div>
              <div>
                <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{titulo}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--gris)', lineHeight: 1.5 }}>{desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Referencia rápida */}
      <div>
        <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
          Referencia rápida
        </h2>
        <div className="demo" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="tabla">
            <thead>
              <tr><th>Concepto</th><th>Descripción</th></tr>
            </thead>
            <tbody>
              <tr><td><code>state</code></td><td>El estado actual. Nunca se muta directamente.</td></tr>
              <tr><td><code>action</code></td><td>Objeto que describe qué ocurrió. Siempre tiene <code>type</code>.</td></tr>
              <tr><td><code>reducer(state, action)</code></td><td>Función pura: recibe estado + acción, devuelve nuevo estado.</td></tr>
              <tr><td><code>dispatch(action)</code></td><td>Envía una acción al reducer para provocar una transición.</td></tr>
              <tr><td><code>payload</code></td><td>Datos adicionales en la acción (ej: <code>{`{ type: 'ADD', payload: item }`}</code>).</td></tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

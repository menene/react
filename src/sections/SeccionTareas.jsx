import { useState } from 'react'

let nextId = 4

function crearTarea(texto) {
  return { id: nextId++, texto, completada: false }
}

const INICIALES = [
  { id: 1, texto: 'Aprender componentes de React',  completada: true  },
  { id: 2, texto: 'Entender el flujo de props',      completada: false },
  { id: 3, texto: 'Practicar useState con ejemplos', completada: false },
]

const FILTROS = ['todas', 'activas', 'completadas']

export default function SeccionTareas() {
  const [tareas, setTareas] = useState(INICIALES)
  const [input, setInput]   = useState('')
  const [filtro, setFiltro] = useState('todas')

  function agregar(e) {
    e.preventDefault()
    const texto = input.trim()
    if (!texto) return
    setTareas(prev => [...prev, crearTarea(texto)])
    setInput('')
  }

  function toggleCompletar(id) {
    setTareas(prev =>
      prev.map(t => t.id === id ? { ...t, completada: !t.completada } : t)
    )
  }

  function eliminar(id) {
    setTareas(prev => prev.filter(t => t.id !== id))
  }

  function limpiarCompletadas() {
    setTareas(prev => prev.filter(t => !t.completada))
  }

  const visibles = tareas.filter(t => {
    if (filtro === 'activas')     return !t.completada
    if (filtro === 'completadas') return  t.completada
    return true
  })

  const pendientes   = tareas.filter(t => !t.completada).length
  const completadas  = tareas.length - pendientes

  return (
    <div style={{ maxWidth: '560px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        {[
          { valor: tareas.length,   label: 'Total',       color: 'var(--gris-oscuro)' },
          { valor: pendientes,      label: 'Pendientes',  color: 'var(--azul)' },
          { valor: completadas,     label: 'Completadas', color: 'var(--verde)' },
        ].map(({ valor, label, color }) => (
          <div key={label} style={{
            flex: 1,
            background: 'white',
            border: '1px solid var(--borde)',
            borderRadius: 'var(--radio)',
            padding: '0.875rem',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color }}>{valor}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Agregar */}
      <form onSubmit={agregar} style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          className="input"
          placeholder="Nueva tarea..."
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button className="btn primario" type="submit">Agregar</button>
      </form>

      {/* Filtros */}
      <div style={{ display: 'flex', gap: '0.375rem' }}>
        {FILTROS.map(f => (
          <button
            key={f}
            className={`btn ${filtro === f ? 'primario' : 'secundario'}`}
            style={{ flex: 1, textTransform: 'capitalize' }}
            onClick={() => setFiltro(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Lista */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        {visibles.length === 0 && (
          <p style={{ color: 'var(--gris)', textAlign: 'center', padding: '2.5rem', fontStyle: 'italic' }}>
            Sin tareas aquí.
          </p>
        )}
        {visibles.map(tarea => (
          <div
            key={tarea.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.875rem 1rem',
              background: 'white',
              border: '1px solid var(--borde)',
              borderRadius: 'var(--radio)',
              opacity: tarea.completada ? 0.55 : 1,
              transition: 'opacity 0.2s',
            }}
          >
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={() => toggleCompletar(tarea.id)}
              style={{ width: '1.1rem', height: '1.1rem', cursor: 'pointer', accentColor: 'var(--verde)', flexShrink: 0 }}
            />
            <span style={{
              flex: 1,
              textDecoration: tarea.completada ? 'line-through' : 'none',
              color: tarea.completada ? 'var(--gris)' : 'var(--gris-oscuro)',
              fontSize: '0.95rem',
            }}>
              {tarea.texto}
            </span>
            <button
              onClick={() => eliminar(tarea.id)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--gris)', fontSize: '1.2rem', lineHeight: 1,
                padding: '0.2rem 0.3rem', borderRadius: '4px',
              }}
              title="Eliminar"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Limpiar */}
      {completadas > 0 && (
        <button className="btn secundario" onClick={limpiarCompletadas} style={{ alignSelf: 'flex-start' }}>
          Limpiar {completadas} completada{completadas !== 1 ? 's' : ''}
        </button>
      )}

    </div>
  )
}

import { useReducer, useState } from 'react'

// ══════════════════════════════════════════════════════════════════════════
// ESTADO INICIAL
// ══════════════════════════════════════════════════════════════════════════

const TAREAS_INICIALES = [
  { id: 1, titulo: 'Diseñar wireframes',       prioridad: 'alta',  categoria: 'Trabajo',  status: 'hecho'      },
  { id: 2, titulo: 'Revisar pull requests',    prioridad: 'alta',  categoria: 'Trabajo',  status: 'en-progreso' },
  { id: 3, titulo: 'Escribir tests unitarios', prioridad: 'media', categoria: 'Trabajo',  status: 'pendiente'  },
  { id: 4, titulo: 'Leer sobre useReducer',    prioridad: 'media', categoria: 'Estudio',  status: 'hecho'      },
  { id: 5, titulo: 'Practicar TypeScript',     prioridad: 'baja',  categoria: 'Estudio',  status: 'pendiente'  },
  { id: 6, titulo: 'Hacer ejercicio',          prioridad: 'media', categoria: 'Personal', status: 'pendiente'  },
]

const initialState = {
  tareas: TAREAS_INICIALES,
  filtro: { status: 'todas', prioridad: 'todas', categoria: 'todas' },
  mostrarReducer: false,
}

// ══════════════════════════════════════════════════════════════════════════
// REDUCER
// ══════════════════════════════════════════════════════════════════════════

function reducer(state, action) {
  switch (action.type) {

    case 'AGREGAR':
      return {
        ...state,
        tareas: [{ id: Date.now(), ...action.tarea }, ...state.tareas],
      }

    case 'ELIMINAR':
      return {
        ...state,
        tareas: state.tareas.filter(t => t.id !== action.id),
      }

    case 'SET_STATUS': {
      const FLUJO = { pendiente: 'en-progreso', 'en-progreso': 'hecho', hecho: 'pendiente' }
      return {
        ...state,
        tareas: state.tareas.map(t =>
          t.id === action.id ? { ...t, status: FLUJO[t.status] } : t
        ),
      }
    }

    case 'SET_PRIORIDAD':
      return {
        ...state,
        tareas: state.tareas.map(t =>
          t.id === action.id ? { ...t, prioridad: action.prioridad } : t
        ),
      }

    case 'SET_FILTRO':
      return {
        ...state,
        filtro: { ...state.filtro, [action.campo]: action.valor },
      }

    case 'LIMPIAR_HECHAS':
      return {
        ...state,
        tareas: state.tareas.filter(t => t.status !== 'hecho'),
      }

    case 'TOGGLE_REDUCER':
      return { ...state, mostrarReducer: !state.mostrarReducer }

    case 'RESET':
      return initialState

    default:
      return state
  }
}

// ══════════════════════════════════════════════════════════════════════════
// HELPERS DE ESTILO
// ══════════════════════════════════════════════════════════════════════════

const PRIORIDAD_STYLE = {
  alta:  { bg: 'var(--rojo-claro)',     color: 'var(--rojo)',  label: 'Alta'  },
  media: { bg: 'var(--amarillo-claro)', color: '#92400e',      label: 'Media' },
  baja:  { bg: 'var(--verde-claro)',    color: 'var(--verde)', label: 'Baja'  },
}

const STATUS_STYLE = {
  'pendiente':   { bg: 'var(--gris-claro)', color: 'var(--gris)',  label: 'Pendiente',    next: 'Iniciar →' },
  'en-progreso': { bg: 'var(--azul-claro)', color: 'var(--azul)',  label: 'En progreso',  next: 'Completar →' },
  'hecho':       { bg: 'var(--verde-claro)', color: 'var(--verde)', label: 'Hecho',       next: 'Reabrir →' },
}

const CATEGORIAS   = ['Trabajo', 'Estudio', 'Personal']
const PRIORIDADES  = ['alta', 'media', 'baja']

// ══════════════════════════════════════════════════════════════════════════
// COMPONENTES
// ══════════════════════════════════════════════════════════════════════════

function TarjetaTarea({ tarea, dispatch }) {
  const st = STATUS_STYLE[tarea.status]
  const pr = PRIORIDAD_STYLE[tarea.prioridad]

  return (
    <div style={{
      background: 'white', border: '1px solid var(--borde)', borderRadius: 'var(--radio)',
      padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.625rem',
      boxShadow: 'var(--sombra)',
    }}>
      {/* Titulo */}
      <div style={{ fontWeight: 600, fontSize: '0.9rem', lineHeight: 1.35 }}>{tarea.titulo}</div>

      {/* Badges */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        <span style={{
          fontSize: '0.72rem', fontWeight: 700, padding: '0.15rem 0.55rem', borderRadius: 999,
          background: pr.bg, color: pr.color,
        }}>
          {pr.label}
        </span>
        <span style={{
          fontSize: '0.72rem', fontWeight: 600, padding: '0.15rem 0.55rem', borderRadius: 999,
          background: 'var(--gris-claro)', color: 'var(--gris)', border: '1px solid var(--borde)',
        }}>
          {tarea.categoria}
        </span>
      </div>

      {/* Status + acciones */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.25rem' }}>
        <span style={{
          fontSize: '0.72rem', fontWeight: 700, padding: '0.15rem 0.55rem', borderRadius: 999,
          background: st.bg, color: st.color,
        }}>
          {st.label}
        </span>
        <button
          className="btn secundario"
          style={{ fontSize: '0.72rem', padding: '0.2rem 0.55rem', marginLeft: 'auto' }}
          onClick={() => dispatch({ type: 'SET_STATUS', id: tarea.id })}
        >
          {st.next}
        </button>
        <button
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gris)', fontSize: '0.9rem', padding: '0.2rem' }}
          onClick={() => dispatch({ type: 'ELIMINAR', id: tarea.id })}
          title="Eliminar"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

function FormNuevaTarea({ dispatch }) {
  const [form, setForm] = useState({ titulo: '', prioridad: 'media', categoria: 'Trabajo' })
  const [abierto, setAbierto] = useState(false)

  const set = (campo, valor) => setForm(f => ({ ...f, [campo]: valor }))

  const agregar = () => {
    if (!form.titulo.trim()) return
    dispatch({ type: 'AGREGAR', tarea: { ...form, status: 'pendiente' } })
    setForm({ titulo: '', prioridad: 'media', categoria: 'Trabajo' })
    setAbierto(false)
  }

  if (!abierto) {
    return (
      <button className="btn primario" style={{ alignSelf: 'flex-start' }} onClick={() => setAbierto(true)}>
        + Nueva tarea
      </button>
    )
  }

  return (
    <div style={{
      background: 'white', border: '1px solid var(--azul-borde)', borderRadius: 'var(--radio)',
      padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem',
      boxShadow: '0 0 0 3px var(--azul-claro)',
    }}>
      <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>Nueva tarea</div>
      <input
        className="input"
        placeholder="Título de la tarea..."
        value={form.titulo}
        onChange={e => set('titulo', e.target.value)}
        onKeyDown={e => e.key === 'Enter' && agregar()}
        autoFocus
      />
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 130 }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--gris)' }}>Prioridad</div>
          <select className="input" value={form.prioridad} onChange={e => set('prioridad', e.target.value)}>
            {PRIORIDADES.map(p => <option key={p} value={p}>{PRIORIDAD_STYLE[p].label}</option>)}
          </select>
        </div>
        <div style={{ flex: 1, minWidth: 130 }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem', color: 'var(--gris)' }}>Categoría</div>
          <select className="input" value={form.categoria} onChange={e => set('categoria', e.target.value)}>
            {CATEGORIAS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="btn primario" onClick={agregar}>Agregar</button>
        <button className="btn secundario" onClick={() => setAbierto(false)}>Cancelar</button>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════
// PÁGINA PRINCIPAL
// ══════════════════════════════════════════════════════════════════════════

export default function GestorTareas() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { tareas, filtro, mostrarReducer } = state

  // Filtrar tareas
  const tareasFiltradas = tareas.filter(t => {
    if (filtro.status    !== 'todas'  && t.status    !== filtro.status)    return false
    if (filtro.prioridad !== 'todas'  && t.prioridad !== filtro.prioridad) return false
    if (filtro.categoria !== 'todas'  && t.categoria !== filtro.categoria) return false
    return true
  })

  // Stats
  const stats = {
    pendiente:    tareas.filter(t => t.status === 'pendiente').length,
    'en-progreso': tareas.filter(t => t.status === 'en-progreso').length,
    hecho:        tareas.filter(t => t.status === 'hecho').length,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Gestor de Tareas</h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--gris)', marginTop: '0.2rem' }}>
            Caso práctico — todo el estado vive en un solo <code>useReducer</code>
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            className={`btn ${mostrarReducer ? 'primario' : 'secundario'}`}
            style={{ fontSize: '0.8rem' }}
            onClick={() => dispatch({ type: 'TOGGLE_REDUCER' })}
          >
            {mostrarReducer ? 'Ocultar' : 'Ver'} reducer
          </button>
          {stats.hecho > 0 && (
            <button className="btn secundario" style={{ fontSize: '0.8rem' }}
              onClick={() => dispatch({ type: 'LIMPIAR_HECHAS' })}>
              Limpiar hechas ({stats.hecho})
            </button>
          )}
          <button className="btn secundario" style={{ fontSize: '0.8rem' }}
            onClick={() => dispatch({ type: 'RESET' })}>
            Reset
          </button>
        </div>
      </div>

      {/* Reducer code (colapsable) */}
      {mostrarReducer && (
        <pre className="codigo" style={{ fontSize: '0.78rem' }}>{`function reducer(state, action) {
  switch (action.type) {

    case 'AGREGAR':
      return { ...state, tareas: [{ id: Date.now(), ...action.tarea }, ...state.tareas] }

    case 'ELIMINAR':
      return { ...state, tareas: state.tareas.filter(t => t.id !== action.id) }

    case 'SET_STATUS': {
      const FLUJO = { pendiente: 'en-progreso', 'en-progreso': 'hecho', hecho: 'pendiente' }
      return { ...state, tareas: state.tareas.map(t =>
        t.id === action.id ? { ...t, status: FLUJO[t.status] } : t
      )}
    }

    case 'SET_FILTRO':
      return { ...state, filtro: { ...state.filtro, [action.campo]: action.valor } }

    case 'LIMPIAR_HECHAS':
      return { ...state, tareas: state.tareas.filter(t => t.status !== 'hecho') }

    case 'RESET':
      return initialState
  }
}`}</pre>
      )}

      {/* Stats */}
      <div className="grid-3">
        {[
          { key: 'pendiente',    label: 'Pendientes',   color: 'var(--gris)' },
          { key: 'en-progreso',  label: 'En progreso',  color: 'var(--azul)' },
          { key: 'hecho',        label: 'Completadas',  color: 'var(--verde)' },
        ].map(({ key, label, color }) => (
          <div key={key} style={{
            background: 'white', border: '1px solid var(--borde)', borderRadius: 'var(--radio)',
            padding: '1rem', textAlign: 'center', cursor: 'pointer',
            outline: filtro.status === key ? `2px solid ${color}` : 'none',
          }}
            onClick={() => dispatch({ type: 'SET_FILTRO', campo: 'status', valor: filtro.status === key ? 'todas' : key })}
          >
            <div style={{ fontSize: '2rem', fontWeight: 700, color }}>{stats[key]}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div className="filtros">
        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--gris)' }}>Filtrar:</span>

        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
          {['todas', 'pendiente', 'en-progreso', 'hecho'].map(s => (
            <button key={s}
              className={`btn ${filtro.status === s ? 'primario' : 'secundario'}`}
              style={{ fontSize: '0.78rem', padding: '0.2rem 0.6rem' }}
              onClick={() => dispatch({ type: 'SET_FILTRO', campo: 'status', valor: s })}>
              {s === 'todas' ? 'Todos' : STATUS_STYLE[s]?.label ?? s}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
          {['todas', ...PRIORIDADES].map(p => (
            <button key={p}
              className={`btn ${filtro.prioridad === p ? 'primario' : 'secundario'}`}
              style={{ fontSize: '0.78rem', padding: '0.2rem 0.6rem' }}
              onClick={() => dispatch({ type: 'SET_FILTRO', campo: 'prioridad', valor: p })}>
              {p === 'todas' ? 'Toda prioridad' : PRIORIDAD_STYLE[p].label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
          {['todas', ...CATEGORIAS].map(c => (
            <button key={c}
              className={`btn ${filtro.categoria === c ? 'primario' : 'secundario'}`}
              style={{ fontSize: '0.78rem', padding: '0.2rem 0.6rem' }}
              onClick={() => dispatch({ type: 'SET_FILTRO', campo: 'categoria', valor: c })}>
              {c === 'todas' ? 'Toda categoría' : c}
            </button>
          ))}
        </div>
      </div>

      {/* Nueva tarea */}
      <FormNuevaTarea dispatch={dispatch} />

      {/* Grid de tareas */}
      {tareasFiltradas.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--gris)' }}>
          Sin tareas con los filtros actuales.
        </div>
      ) : (
        <>
          <div style={{ fontSize: '0.82rem', color: 'var(--gris)' }}>
            {tareasFiltradas.length} de {tareas.length} tareas
            {' · '}dispatch ejecutado sobre state: <code style={{ fontSize: '0.75rem' }}>{`{ tareas: [...${tareas.length}], filtro }`}</code>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem' }}>
            {tareasFiltradas.map(t => (
              <TarjetaTarea key={t.id} tarea={t} dispatch={dispatch} />
            ))}
          </div>
        </>
      )}

    </div>
  )
}

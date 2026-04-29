import { useReducer, useState } from 'react'

// ══════════════════════════════════════════════════════════════════════════
// PATRÓN 1 — Estado de formulario complejo
// ══════════════════════════════════════════════════════════════════════════

const formInicial = {
  nombre: '', email: '', rol: 'viewer', activo: true,
  errors: {}, enviado: false,
}

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_CAMPO':
      return { ...state, [action.campo]: action.valor, errors: { ...state.errors, [action.campo]: '' } }
    case 'VALIDAR': {
      const errors = {}
      if (!state.nombre.trim())               errors.nombre = 'El nombre es requerido'
      if (!state.email.includes('@'))          errors.email  = 'Email inválido'
      return { ...state, errors }
    }
    case 'ENVIAR':
      return { ...state, enviado: true, errors: {} }
    case 'RESET':
      return formInicial
    default:
      return state
  }
}

function DemoFormulario() {
  const [state, dispatch] = useReducer(formReducer, formInicial)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Primero validar, luego enviar si no hay errores
    const errors = {}
    if (!state.nombre.trim()) errors.nombre = 'El nombre es requerido'
    if (!state.email.includes('@')) errors.email = 'Email inválido'
    if (Object.keys(errors).length > 0) {
      dispatch({ type: 'VALIDAR' })
    } else {
      dispatch({ type: 'ENVIAR' })
    }
  }

  if (state.enviado) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div className="callout ok">
          <strong>Usuario creado:</strong> {state.nombre} — {state.email} — rol: {state.rol}
        </div>
        <button className="btn secundario" style={{ alignSelf: 'flex-start' }}
          onClick={() => dispatch({ type: 'RESET' })}>
          Crear otro
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Nombre</label>
        <input className="input" placeholder="Ana García" value={state.nombre}
          onChange={e => dispatch({ type: 'SET_CAMPO', campo: 'nombre', valor: e.target.value })} />
        {state.errors.nombre && <span style={{ color: 'var(--rojo)', fontSize: '0.78rem' }}>{state.errors.nombre}</span>}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
        <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Email</label>
        <input className="input" placeholder="ana@ejemplo.com" value={state.email}
          onChange={e => dispatch({ type: 'SET_CAMPO', campo: 'email', valor: e.target.value })} />
        {state.errors.email && <span style={{ color: 'var(--rojo)', fontSize: '0.78rem' }}>{state.errors.email}</span>}
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 160, display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Rol</label>
          <select className="input" value={state.rol}
            onChange={e => dispatch({ type: 'SET_CAMPO', campo: 'rol', valor: e.target.value })}>
            <option value="viewer">Viewer</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', justifyContent: 'flex-end' }}>
          <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={state.activo}
              onChange={e => dispatch({ type: 'SET_CAMPO', campo: 'activo', valor: e.target.checked })} />
            Cuenta activa
          </label>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="submit" className="btn primario">Crear usuario</button>
        <button type="button" className="btn secundario" onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
      </div>
    </form>
  )
}

// ══════════════════════════════════════════════════════════════════════════
// PATRÓN 2 — Estado async (loading / success / error)
// ══════════════════════════════════════════════════════════════════════════

const asyncInicial = { status: 'idle', data: null, error: null }

function asyncReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':   return { status: 'loading', data: null, error: null }
    case 'FETCH_SUCCESS': return { status: 'success', data: action.data, error: null }
    case 'FETCH_ERROR':   return { status: 'error', data: null, error: action.error }
    case 'RESET':         return asyncInicial
    default:              return state
  }
}

const USUARIOS_FALSOS = [
  { id: 1, nombre: 'Ana García',    email: 'ana@ejemplo.com',    rol: 'admin' },
  { id: 2, nombre: 'Luis Pérez',    email: 'luis@ejemplo.com',   rol: 'editor' },
  { id: 3, nombre: 'Sara Méndez',   email: 'sara@ejemplo.com',   rol: 'viewer' },
  { id: 99, error: true }
]

function DemoAsync() {
  const [state, dispatch] = useReducer(asyncReducer, asyncInicial)
  const [userId, setUserId] = useState(1)

  const fetchUsuario = (id) => {
    dispatch({ type: 'FETCH_START' })
    setTimeout(() => {
      const usuario = USUARIOS_FALSOS.find(u => u.id === id)
      if (!usuario || usuario.error) {
        dispatch({ type: 'FETCH_ERROR', error: `Usuario ${id} no encontrado` })
      } else {
        dispatch({ type: 'FETCH_SUCCESS', data: usuario })
      }
    }, 1000)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--gris)' }}>Cargar usuario ID:</span>
        {[1, 2, 3, 99].map(id => (
          <button key={id}
            className={`btn ${userId === id ? 'primario' : 'secundario'}`}
            style={{ fontSize: '0.82rem', padding: '0.35rem 0.7rem' }}
            onClick={() => { setUserId(id); fetchUsuario(id) }}>
            {id === 99 ? '99 (error)' : id}
          </button>
        ))}
        {state.status !== 'idle' && (
          <button className="btn secundario" style={{ fontSize: '0.82rem' }}
            onClick={() => dispatch({ type: 'RESET' })}>
            Reset
          </button>
        )}
      </div>

      {state.status === 'idle' && (
        <p style={{ color: 'var(--gris)', fontSize: '0.875rem' }}>Haz clic en un ID para disparar el fetch.</p>
      )}
      {state.status === 'loading' && (
        <div className="callout info">Cargando...</div>
      )}
      {state.status === 'success' && (
        <div className="callout ok">
          <strong>{state.data.nombre}</strong> — {state.data.email} —
          <code style={{ marginLeft: '0.4rem' }}>{state.data.rol}</code>
        </div>
      )}
      {state.status === 'error' && (
        <div className="callout error">{state.error}</div>
      )}
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════
// PATRÓN 3 — Undo / Redo con historial
// ══════════════════════════════════════════════════════════════════════════

const undoInicial = {
  past:    [],
  present: [{ id: 1, texto: 'Primera nota de ejemplo' }],
  future:  [],
}

function undoReducer(state, action) {
  switch (action.type) {
    case 'AGREGAR': {
      const nuevaLista = [...state.present, { id: Date.now(), texto: action.texto }]
      return { past: [...state.past, state.present], present: nuevaLista, future: [] }
    }
    case 'ELIMINAR': {
      const nuevaLista = state.present.filter(n => n.id !== action.id)
      return { past: [...state.past, state.present], present: nuevaLista, future: [] }
    }
    case 'UNDO': {
      if (state.past.length === 0) return state
      const anterior = state.past[state.past.length - 1]
      return {
        past:    state.past.slice(0, -1),
        present: anterior,
        future:  [state.present, ...state.future],
      }
    }
    case 'REDO': {
      if (state.future.length === 0) return state
      const siguiente = state.future[0]
      return {
        past:    [...state.past, state.present],
        present: siguiente,
        future:  state.future.slice(1),
      }
    }
    default: return state
  }
}

function DemoUndo() {
  const [state, dispatch] = useReducer(undoReducer, undoInicial)
  const [input, setInput] = useState('')

  const agregar = () => {
    if (!input.trim()) return
    dispatch({ type: 'AGREGAR', texto: input.trim() })
    setInput('')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Controles undo/redo */}
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <button className="btn secundario" disabled={state.past.length === 0}
          onClick={() => dispatch({ type: 'UNDO' })}>
          ↩ Undo
        </button>
        <button className="btn secundario" disabled={state.future.length === 0}
          onClick={() => dispatch({ type: 'REDO' })}>
          Redo ↪
        </button>
        <span style={{ fontSize: '0.78rem', color: 'var(--gris)', marginLeft: '0.25rem' }}>
          historial: {state.past.length} | futuro: {state.future.length}
        </span>
      </div>

      {/* Agregar nota */}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input className="input" placeholder="Nueva nota..." value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && agregar()} />
        <button className="btn primario" onClick={agregar}>Agregar</button>
      </div>

      {/* Lista */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {state.present.length === 0 && (
          <p style={{ color: 'var(--gris)', fontSize: '0.875rem' }}>Sin notas. (Prueba Undo para recuperarlas)</p>
        )}
        {state.present.map(nota => (
          <div key={nota.id} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0.5rem 0.875rem', background: 'var(--gris-claro)',
            borderRadius: 'var(--radio)', border: '1px solid var(--borde)', fontSize: '0.875rem',
          }}>
            <span>{nota.texto}</span>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--rojo)', fontSize: '0.9rem' }}
              onClick={() => dispatch({ type: 'ELIMINAR', id: nota.id })}>✕</button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Página ────────────────────────────────────────────────────────────────

export default function Patrones() {
  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo">Patrones comunes</h1>
        <p className="seccion-subtitulo">
          Tres patrones que aparecen constantemente en aplicaciones reales: formularios complejos, estado async y undo/redo.
        </p>
      </div>

      {/* Formulario */}
      <div className="page-section">
        <div className="section-label">1 — Estado de formulario complejo</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--gris)', marginBottom: '0.75rem' }}>
          Un reducer agrupa todos los campos + errores + estado de envío en un solo objeto. La acción <code>SET_CAMPO</code> maneja cualquier campo sin repetir lógica.
        </p>
        <div className="demo"><DemoFormulario /></div>
        <pre className="codigo" style={{ marginTop: '0.75rem' }}>{`const formInicial = { nombre: '', email: '', rol: 'viewer', errors: {}, enviado: false }

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_CAMPO':
      // Una sola acción maneja TODOS los campos + limpia su error
      return { ...state, [action.campo]: action.valor, errors: { ...state.errors, [action.campo]: '' } }
    case 'VALIDAR':
      return { ...state, errors: validar(state) }
    case 'ENVIAR':
      return { ...state, enviado: true }
    case 'RESET':
      return formInicial
  }
}

// Uso genérico en cualquier input:
onChange={e => dispatch({ type: 'SET_CAMPO', campo: 'nombre', valor: e.target.value })}`}</pre>
      </div>

      {/* Async */}
      <div className="page-section">
        <div className="section-label">2 — Patrón async (loading / success / error)</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--gris)', marginBottom: '0.75rem' }}>
          El patrón más común en apps con fetch. El reducer garantiza que los tres estados (loading, data, error) siempre sean consistentes — no pueden activarse dos a la vez.
        </p>
        <div className="demo"><DemoAsync /></div>
        <pre className="codigo" style={{ marginTop: '0.75rem' }}>{`const asyncInicial = { status: 'idle', data: null, error: null }

function asyncReducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':   return { status: 'loading', data: null, error: null }
    case 'FETCH_SUCCESS': return { status: 'success', data: action.data, error: null }
    case 'FETCH_ERROR':   return { status: 'error',   data: null, error: action.error }
  }
}

// En el componente:
dispatch({ type: 'FETCH_START' })
fetch(url)
  .then(data => dispatch({ type: 'FETCH_SUCCESS', data }))
  .catch(err  => dispatch({ type: 'FETCH_ERROR',  error: err.message }))`}</pre>
        <div className="callout ok" style={{ marginTop: '0.75rem' }}>
          Con <code>useState</code> serían 3 setters separados — fácil olvidarse de limpiar el error al iniciar un nuevo fetch, o mostrar datos viejos junto con el loading. El reducer lo hace imposible.
        </div>
      </div>

      {/* Undo/Redo */}
      <div className="page-section">
        <div className="section-label">3 — Undo / Redo con historial</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--gris)', marginBottom: '0.75rem' }}>
          El estado guarda tres listas: <code>past</code>, <code>present</code> y <code>future</code>. Cada acción mueve el presente al historial antes de aplicar el cambio.
        </p>
        <div className="demo"><DemoUndo /></div>
        <pre className="codigo" style={{ marginTop: '0.75rem' }}>{`const state = { past: [], present: [...], future: [] }

// Cualquier acción que modifica datos:
case 'AGREGAR': {
  const nuevaLista = [...state.present, action.item]
  return {
    past:    [...state.past, state.present],   // guardar snapshot
    present: nuevaLista,
    future:  [],                               // limpiar el futuro
  }
}

case 'UNDO': {
  const anterior = state.past.at(-1)
  return {
    past:    state.past.slice(0, -1),
    present: anterior,
    future:  [state.present, ...state.future],
  }
}`}</pre>
      </div>
    </div>
  )
}

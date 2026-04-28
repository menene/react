import { useReducer, useState } from 'react'

// ---- Reducer ----
const initialState = {
  todos: [
    { id: 1, texto: 'Aprender useReducer', hecho: true },
    { id: 2, texto: 'Hacer un todo list', hecho: false },
  ],
}

function reducer(state, action) {
  switch (action.type) {
    case 'AGREGAR':
      return {
        todos: [
          ...state.todos,
          { id: Date.now(), texto: action.texto, hecho: false },
        ],
      }
    case 'TOGGLE':
      return {
        todos: state.todos.map(t =>
          t.id === action.id ? { ...t, hecho: !t.hecho } : t
        ),
      }
    case 'ELIMINAR':
      return { todos: state.todos.filter(t => t.id !== action.id) }
    case 'LIMPIAR':
      return { todos: state.todos.filter(t => !t.hecho) }
    default:
      return state
  }
}

export default function UseReducer() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [input, setInput] = useState('')

  const agregar = () => {
    if (!input.trim()) return
    dispatch({ type: 'AGREGAR', texto: input.trim() })
    setInput('')
  }

  const hechos = state.todos.filter(t => t.hecho).length

  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo"><code>useReducer</code></h1>
        <p className="seccion-subtitulo">
          Alternativa a <code>useState</code> para estado complejo o con multiples transiciones. Centraliza la logica en un <em>reducer</em> puro.
        </p>
        <div className="callout info">
          <strong>Sintaxis:</strong> <code>const [state, dispatch] = useReducer(reducer, estadoInicial)</code>
        </div>
      </div>

      {/* Demo */}
      <div className="page-section">
        <div className="section-label">Demo — lista de tareas</div>
        <div className="demo" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

          {/* Input */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              className="input"
              placeholder="Nueva tarea..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && agregar()}
            />
            <button className="btn primario" onClick={agregar} style={{ whiteSpace: 'nowrap' }}>
              Agregar
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', fontSize: '0.85rem', color: 'var(--gris)' }}>
            <span>{state.todos.length} tareas · {hechos} completadas</span>
            {hechos > 0 && (
              <button
                className="btn secundario"
                style={{ fontSize: '0.8rem', padding: '0.3rem 0.7rem' }}
                onClick={() => dispatch({ type: 'LIMPIAR' })}
              >
                Limpiar completadas
              </button>
            )}
          </div>

          {/* List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {state.todos.length === 0 && (
              <p style={{ color: 'var(--gris)', textAlign: 'center', padding: '1rem' }}>
                Sin tareas pendientes.
              </p>
            )}
            {state.todos.map(todo => (
              <div
                key={todo.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.625rem 0.875rem',
                  background: 'var(--gris-claro)',
                  borderRadius: 'var(--radio)',
                  border: '1px solid var(--borde)',
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.hecho}
                  onChange={() => dispatch({ type: 'TOGGLE', id: todo.id })}
                  style={{ cursor: 'pointer', width: 16, height: 16 }}
                />
                <span style={{
                  flex: 1,
                  textDecoration: todo.hecho ? 'line-through' : 'none',
                  color: todo.hecho ? 'var(--gris)' : 'inherit',
                }}>
                  {todo.texto}
                </span>
                <button
                  className="btn secundario"
                  style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem', color: 'var(--rojo)', borderColor: 'var(--rojo-claro)' }}
                  onClick={() => dispatch({ type: 'ELIMINAR', id: todo.id })}
                >
                  x
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reducer code */}
      <div className="page-section">
        <div className="section-label">El reducer</div>
        <pre className="codigo">{`function reducer(state, action) {
  switch (action.type) {
    case 'AGREGAR':
      return { todos: [...state.todos, { id: Date.now(), texto: action.texto, hecho: false }] }
    case 'TOGGLE':
      return { todos: state.todos.map(t => t.id === action.id ? { ...t, hecho: !t.hecho } : t) }
    case 'ELIMINAR':
      return { todos: state.todos.filter(t => t.id !== action.id) }
    default:
      return state
  }
}

const [state, dispatch] = useReducer(reducer, { todos: [] })

// Despachar acciones
dispatch({ type: 'AGREGAR', texto: 'Nueva tarea' })
dispatch({ type: 'TOGGLE', id: 1 })
dispatch({ type: 'ELIMINAR', id: 1 })`}</pre>
      </div>

      {/* Cuando usar */}
      <div className="page-section">
        <div className="section-label">¿Cuándo usar useReducer vs useState?</div>
        <div className="demo" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="tabla">
            <thead>
              <tr><th>Situacion</th><th>Preferir</th></tr>
            </thead>
            <tbody>
              <tr><td>Un valor simple (booleano, numero, texto)</td><td><code>useState</code></td></tr>
              <tr><td>Multiples sub-valores relacionados</td><td><code>useReducer</code></td></tr>
              <tr><td>El siguiente estado depende de acciones complejas</td><td><code>useReducer</code></td></tr>
              <tr><td>Quieres logica testeable de forma aislada</td><td><code>useReducer</code></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

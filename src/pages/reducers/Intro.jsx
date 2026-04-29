import { useState, useReducer } from 'react'

// ── Demo 1: useState vs useReducer — contador ─────────────────────────────

function ContadorUseState() {
  const [count, setCount] = useState(0)
  const [step, setStep]   = useState(1)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <label style={{ fontSize: '0.85rem', color: 'var(--gris)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        Paso:
        <input type="number" className="input" style={{ width: 70 }} value={step} min={1}
          onChange={e => setStep(Number(e.target.value))} />
      </label>
      <div className="contador">
        <button className="btn secundario" onClick={() => setCount(c => c - step)}>−</button>
        <span className="contador-valor">{count}</span>
        <button className="btn primario"   onClick={() => setCount(c => c + step)}>+</button>
        <button className="btn secundario" onClick={() => setCount(0)} style={{ marginLeft: '0.5rem' }}>Reset</button>
      </div>
    </div>
  )
}

// ---- useReducer version ----
const contadorInicial = { valor: 0, paso: 1 }

function contadorReducer(state, action) {
  switch (action.type) {
    case 'INCREMENTAR': return { ...state, valor: state.valor + state.paso }
    case 'DECREMENTAR': return { ...state, valor: state.valor - state.paso }
    case 'SET_PASO':    return { ...state, paso: action.paso }
    case 'RESET':       return contadorInicial
    default:            return state
  }
}

function ContadorUseReducer() {
  const [state, dispatch] = useReducer(contadorReducer, contadorInicial)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <label style={{ fontSize: '0.85rem', color: 'var(--gris)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        Paso:
        <input type="number" className="input" style={{ width: 70 }} value={state.paso} min={1}
          onChange={e => dispatch({ type: 'SET_PASO', paso: Number(e.target.value) })} />
      </label>
      <div className="contador">
        <button className="btn secundario" onClick={() => dispatch({ type: 'DECREMENTAR' })}>−</button>
        <span className="contador-valor">{state.valor}</span>
        <button className="btn primario"   onClick={() => dispatch({ type: 'INCREMENTAR' })}>+</button>
        <button className="btn secundario" onClick={() => dispatch({ type: 'RESET' })} style={{ marginLeft: '0.5rem' }}>Reset</button>
      </div>
    </div>
  )
}

// ── Demo 2: reducer con múltiples campos relacionados ─────────────────────

const carritoInicial = { items: [], total: 0, descuento: 0 }

const PRODUCTOS = [
  { id: 1, nombre: 'Teclado', precio: 89 },
  { id: 2, nombre: 'Mouse',   precio: 45 },
  { id: 3, nombre: 'Monitor', precio: 320 },
]

function carritoReducer(state, action) {
  switch (action.type) {
    case 'AGREGAR': {
      const existe = state.items.find(i => i.id === action.producto.id)
      const items = existe
        ? state.items.map(i => i.id === action.producto.id ? { ...i, qty: i.qty + 1 } : i)
        : [...state.items, { ...action.producto, qty: 1 }]
      const subtotal = items.reduce((acc, i) => acc + i.precio * i.qty, 0)
      return { ...state, items, total: subtotal * (1 - state.descuento / 100) }
    }
    case 'QUITAR': {
      const items = state.items.filter(i => i.id !== action.id)
      const subtotal = items.reduce((acc, i) => acc + i.precio * i.qty, 0)
      return { ...state, items, total: subtotal * (1 - state.descuento / 100) }
    }
    case 'SET_DESCUENTO': {
      const subtotal = state.items.reduce((acc, i) => acc + i.precio * i.qty, 0)
      return { ...state, descuento: action.valor, total: subtotal * (1 - action.valor / 100) }
    }
    case 'VACIAR': return carritoInicial
    default:        return state
  }
}

function DemoCarrito() {
  const [state, dispatch] = useReducer(carritoReducer, carritoInicial)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {PRODUCTOS.map(p => (
          <button key={p.id} className="btn secundario" style={{ fontSize: '0.82rem' }}
            onClick={() => dispatch({ type: 'AGREGAR', producto: p })}>
            + {p.nombre} (${p.precio})
          </button>
        ))}
      </div>

      {state.items.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {state.items.map(i => (
            <div key={i.id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0.5rem 0.875rem', background: 'var(--gris-claro)',
              borderRadius: 'var(--radio)', border: '1px solid var(--borde)', fontSize: '0.875rem',
            }}>
              <span>{i.nombre} ×{i.qty}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontWeight: 700 }}>${i.precio * i.qty}</span>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--rojo)' }}
                  onClick={() => dispatch({ type: 'QUITAR', id: i.id })}>✕</button>
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--gris)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              Descuento %:
              <input type="number" className="input" style={{ width: 70 }} value={state.descuento} min={0} max={100}
                onChange={e => dispatch({ type: 'SET_DESCUENTO', valor: Number(e.target.value) })} />
            </label>
            <div style={{ marginLeft: 'auto', fontWeight: 700, fontSize: '1rem' }}>
              Total: <span style={{ color: 'var(--azul)' }}>${state.total.toFixed(2)}</span>
            </div>
          </div>
          <button className="btn secundario" style={{ alignSelf: 'flex-start', fontSize: '0.8rem' }}
            onClick={() => dispatch({ type: 'VACIAR' })}>
            Vaciar carrito
          </button>
        </div>
      )}
      {state.items.length === 0 && (
        <p style={{ color: 'var(--gris)', fontSize: '0.875rem' }}>Agrega productos para ver el estado del reducer.</p>
      )}
    </div>
  )
}

// ── Página ────────────────────────────────────────────────────────────────

export default function Intro() {
  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo">Anatomía del reducer</h1>
        <p className="seccion-subtitulo">
          Un reducer es una función pura <code>(state, action) → newState</code>.
          Centraliza todas las transiciones de estado en un solo lugar predecible.
        </p>
      </div>

      {/* Anatomía */}
      <div className="page-section">
        <div className="section-label">La estructura base</div>
        <pre className="codigo">{`// 1. Estado inicial
const initialState = { count: 0 }

// 2. El reducer — función pura, sin side effects
function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENTAR':
      return { ...state, count: state.count + 1 }   // devuelve NUEVO objeto
    case 'RESET':
      return initialState
    default:
      return state   // siempre un default que devuelve el estado actual
  }
}

// 3. Usar en el componente
const [state, dispatch] = useReducer(reducer, initialState)

// 4. Disparar acciones
dispatch({ type: 'INCREMENTAR' })           // acción simple
dispatch({ type: 'SET_NOMBRE', valor: 'Ana' })  // con payload`}</pre>
        <div className="callout info" style={{ marginTop: '0.75rem' }}>
          <strong>Regla de oro:</strong> el reducer <em>nunca</em> muta el estado. Siempre devuelve un objeto nuevo con spread (<code>{'{ ...state, campo: nuevoValor }'}</code>).
        </div>
      </div>

      {/* useState vs useReducer */}
      <div className="page-section">
        <div className="section-label">useState vs useReducer — mismo resultado, distinta estructura</div>
        <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
              Con useState
            </div>
            <div className="demo">
              <ContadorUseState />
            </div>
            <pre className="codigo" style={{ fontSize: '0.78rem', marginTop: '0.5rem' }}>{`const [count, setCount] = useState(0)
const [step, setStep]   = useState(1)

// Lógica en cada handler
onClick={() => setCount(c => c + step)}
onClick={() => setCount(c => c - step)}
onClick={() => setCount(0)}`}</pre>
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
              Con useReducer
            </div>
            <div className="demo">
              <ContadorUseReducer />
            </div>
            <pre className="codigo" style={{ fontSize: '0.78rem', marginTop: '0.5rem' }}>{`const [state, dispatch] =
  useReducer(reducer, { valor: 0, paso: 1 })

// Intención clara en cada dispatch
dispatch({ type: 'INCREMENTAR' })
dispatch({ type: 'DECREMENTAR' })
dispatch({ type: 'RESET' })`}</pre>
          </div>
        </div>
        <div className="callout warn">
          Para un contador simple, <code>useState</code> es perfectamente válido. <code>useReducer</code> brilla cuando el estado tiene <strong>múltiples campos relacionados</strong> o las transiciones son <strong>complejas</strong>.
        </div>
      </div>

      {/* Campos relacionados */}
      <div className="page-section">
        <div className="section-label">Cuando los campos de estado están relacionados</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--gris)', marginBottom: '0.75rem' }}>
          Aquí el total depende de los items y el descuento. Con <code>useState</code> habría que sincronizarlos manualmente en cada handler. El reducer los actualiza de forma consistente en un solo lugar.
        </p>
        <div className="demo">
          <DemoCarrito />
        </div>
        <pre className="codigo" style={{ marginTop: '0.75rem' }}>{`case 'AGREGAR': {
  const items = ...agregar o incrementar...
  // El reducer recalcula el total automáticamente
  // No hay riesgo de que queden desincronizados
  const subtotal = items.reduce((acc, i) => acc + i.precio * i.qty, 0)
  return { ...state, items, total: subtotal * (1 - state.descuento / 100) }
}`}</pre>
      </div>

      {/* Cuándo usar */}
      <div className="page-section">
        <div className="section-label">¿Cuándo elegir useReducer?</div>
        <div className="demo" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="tabla">
            <thead><tr><th>Señal</th><th>Preferir</th></tr></thead>
            <tbody>
              <tr><td>Un valor simple, pocas transiciones</td><td><code>useState</code></td></tr>
              <tr><td>Varios campos de estado relacionados</td><td><code>useReducer</code></td></tr>
              <tr><td>El siguiente estado depende del anterior de forma compleja</td><td><code>useReducer</code></td></tr>
              <tr><td>Necesitas trazar qué cambió y por qué (logging, debug)</td><td><code>useReducer</code></td></tr>
              <tr><td>Quieres testear la lógica de estado de forma aislada</td><td><code>useReducer</code> — el reducer es una función pura</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

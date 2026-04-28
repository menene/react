import { useState, useEffect, useRef, useMemo, useCallback, memo } from 'react'
import { CartProvider, useCart } from '../context/CartContext'

// ── Custom hook: useDebounce ───────────────────────────────────────────────

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

// ── Datos ──────────────────────────────────────────────────────────────────

const PRODUCTOS = [
  { id: 1,  nombre: 'Teclado mecánico TKL',     precio: 89,  categoria: 'Tech',   emoji: '⌨️',  stock: 12 },
  { id: 2,  nombre: 'Mouse inalámbrico Pro',     precio: 55,  categoria: 'Tech',   emoji: '🖱️',  stock: 8  },
  { id: 3,  nombre: 'Monitor 27" 144Hz',         precio: 320, categoria: 'Tech',   emoji: '🖥️',  stock: 4  },
  { id: 4,  nombre: 'Auriculares Noise Cancel',  precio: 149, categoria: 'Tech',   emoji: '🎧',  stock: 6  },
  { id: 5,  nombre: 'Webcam 4K',                 precio: 110, categoria: 'Tech',   emoji: '📷',  stock: 9  },
  { id: 6,  nombre: 'Camiseta Algodón Premium',  precio: 28,  categoria: 'Ropa',   emoji: '👕',  stock: 30 },
  { id: 7,  nombre: 'Sudadera con capucha',      precio: 54,  categoria: 'Ropa',   emoji: '🧥',  stock: 15 },
  { id: 8,  nombre: 'Zapatillas Running',        precio: 95,  categoria: 'Ropa',   emoji: '👟',  stock: 7  },
  { id: 9,  nombre: 'Mochila 30L',               precio: 72,  categoria: 'Ropa',   emoji: '🎒',  stock: 10 },
  { id: 10, nombre: 'Lámpara de escritorio LED', precio: 42,  categoria: 'Hogar',  emoji: '💡',  stock: 20 },
  { id: 11, nombre: 'Cafetera automática',       precio: 135, categoria: 'Hogar',  emoji: '☕',  stock: 5  },
  { id: 12, nombre: 'Set de plantas interior',   precio: 38,  categoria: 'Hogar',  emoji: '🪴',  stock: 14 },
  { id: 13, nombre: 'Clean Code',                precio: 35,  categoria: 'Libros', emoji: '📗',  stock: 25 },
  { id: 14, nombre: 'The Pragmatic Programmer',  precio: 40,  categoria: 'Libros', emoji: '📘',  stock: 18 },
  { id: 15, nombre: 'Designing Data Systems',    precio: 55,  categoria: 'Libros', emoji: '📙',  stock: 11 },
]

const CATEGORIAS = ['Todas', 'Tech', 'Ropa', 'Hogar', 'Libros']

// ── Info de cada hook para el modal ───────────────────────────────────────

const HOOKS_INFO = {
  useState: {
    donde: 'TiendaInterna',
    para: 'Controla búsqueda, categoría activa, ordenamiento, estado de carga y el mensaje toast. Cada cambio provoca un re-render del componente.',
    codigo: `const [busqueda, setBusqueda] = useState('')
const [categoria, setCategoria] = useState('Todas')
const [orden, setOrden] = useState('default')
const [cargando, setCargando] = useState(true)
const [toast, setToast] = useState(null)`,
  },
  useEffect: {
    donde: 'TiendaInterna (×2) + CartProvider (×2)',
    para: 'Simula la carga inicial con un timeout, oculta el toast automáticamente, y carga/persiste el carrito en localStorage.',
    codigo: `// Simular carga inicial
useEffect(() => {
  const t = setTimeout(() => setCargando(false), 800)
  return () => clearTimeout(t)   // cleanup
}, [])

// Ocultar toast después de 2s
useEffect(() => {
  if (!toast) return
  const t = setTimeout(() => setToast(null), 2000)
  return () => clearTimeout(t)
}, [toast])

// En CartProvider: persistir carrito
useEffect(() => {
  localStorage.setItem(KEY, JSON.stringify(items))
}, [items])`,
  },
  useRef: {
    donde: 'TiendaInterna',
    para: 'Guarda una referencia al input de búsqueda para poder enfocarlo programáticamente al hacer clic en "Limpiar", sin causar un re-render.',
    codigo: `const inputRef = useRef(null)

<input ref={inputRef} ... />

// Al limpiar filtros:
inputRef.current?.focus()`,
  },
  useMemo: {
    donde: 'TiendaInterna',
    para: 'Filtra y ordena los 15 productos según búsqueda debounced, categoría y orden. Solo recalcula cuando cambia alguna de esas dependencias, no en cada render.',
    codigo: `const productosFiltrados = useMemo(() => {
  let lista = PRODUCTOS
  if (categoria !== 'Todas')
    lista = lista.filter(p => p.categoria === categoria)
  if (busquedaDebounced.trim())
    lista = lista.filter(p =>
      p.nombre.toLowerCase().includes(busquedaDebounced.toLowerCase()))
  if (orden === 'precio-asc')
    return [...lista].sort((a, b) => a.precio - b.precio)
  // ...
  return lista
}, [categoria, busquedaDebounced, orden])`,
  },
  useCallback: {
    donde: 'TiendaInterna',
    para: 'Estabiliza handleAgregar entre renders. Sin useCallback, cada render crea una función nueva y rompe la optimización de React.memo en TarjetaProducto.',
    codigo: `const handleAgregar = useCallback((producto) => {
  dispatch({ type: 'ADD', producto })
  setToast(\`\${producto.emoji} \${producto.nombre} agregado\`)
}, [dispatch])

// TarjetaProducto recibe onAgregar={handleAgregar}
// Como la referencia es estable, React.memo evita re-renders`,
  },
  useReducer: {
    donde: 'CartProvider (CartContext)',
    para: 'Gestiona el estado del carrito con acciones tipadas en lugar de múltiples useState. El reducer es una función pura y fácil de testear.',
    codigo: `function reducer(state, action) {
  switch (action.type) {
    case 'ADD':    // agregar o incrementar qty
    case 'REMOVE': // eliminar item
    case 'SET_QTY':// cambiar cantidad
    case 'CLEAR':  return []
    case 'LOAD':   return action.items  // desde localStorage
  }
}

const [items, dispatch] = useReducer(reducer, [])
dispatch({ type: 'ADD', producto })`,
  },
  useContext: {
    donde: 'PanelCarrito + TarjetaProducto → vía useCart()',
    para: 'Permite que cualquier componente dentro de CartProvider acceda al carrito sin prop drilling. El custom hook useCart() encapsula el acceso.',
    codigo: `// Custom hook que envuelve useContext
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('Fuera de CartProvider')
  return ctx
}

// Uso en cualquier componente hijo:
const { items, dispatch, total } = useCart()`,
  },
  'React.memo': {
    donde: 'TarjetaProducto',
    para: 'Evita que las 15 tarjetas re-rendericen cuando el padre actualiza estado no relacionado (toast, carga, etc.). Solo re-renderiza si sus props cambian.',
    codigo: `const TarjetaProducto = memo(function TarjetaProducto({ producto, onAgregar }) {
  // Solo re-renderiza si 'producto' u 'onAgregar' cambian.
  // 'onAgregar' debe ser estable → por eso usamos useCallback en el padre.
  return <div>...</div>
})`,
  },
  useDebounce: {
    donde: 'TiendaInterna (custom hook definido en el mismo archivo)',
    para: 'Retrasa la actualización de busquedaDebounced 300ms después de que el usuario deja de escribir. Así useMemo solo re-filtra cuando el usuario pausó, no en cada tecla.',
    codigo: `function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)   // cancela si 'value' cambia antes
  }, [value, delay])
  return debounced
}

// Uso:
const busquedaDebounced = useDebounce(busqueda, 300)
// useMemo usa busquedaDebounced, no busqueda directamente`,
  },
}

// ── Modal de info del hook ─────────────────────────────────────────────────

function HookModal({ hook, onClose }) {
  const info = HOOKS_INFO[hook]

  // Cerrar con Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!info) return null

  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.45)',
        zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'white',
          borderRadius: 'var(--radio)',
          width: '100%', maxWidth: 540,
          boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
          overflow: 'hidden',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
          padding: '1.25rem 1.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <code style={{
            background: 'rgba(255,255,255,0.2)', color: 'white',
            fontSize: '1.05rem', fontWeight: 700,
            padding: '0.25rem 0.75rem', borderRadius: 6, border: 'none',
          }}>
            {hook}
          </code>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white',
              borderRadius: 6, width: 28, height: 28, cursor: 'pointer',
              fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--gris)', marginBottom: '0.3rem' }}>
              Dónde se usa
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--azul)', fontFamily: 'var(--fuente-mono)', fontWeight: 600 }}>
              {info.donde}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--gris)', marginBottom: '0.3rem' }}>
              Para qué
            </div>
            <div style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
              {info.para}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--gris)', marginBottom: '0.5rem' }}>
              Código relevante
            </div>
            <pre className="codigo" style={{ margin: 0, fontSize: '0.78rem' }}>{info.codigo}</pre>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Tarjeta de producto (memoizada con React.memo + useCallback) ───────────

const TarjetaProducto = memo(function TarjetaProducto({ producto, onAgregar }) {
  const { items } = useCart()
  const enCarrito = items.find(i => i.id === producto.id)

  return (
    <div style={{
      background: 'white', border: '1px solid var(--borde)', borderRadius: 'var(--radio)',
      padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem',
      boxShadow: 'var(--sombra)', transition: 'box-shadow 0.15s, border-color 0.15s',
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)'; e.currentTarget.style.borderColor = 'var(--azul-borde)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--sombra)'; e.currentTarget.style.borderColor = 'var(--borde)' }}
    >
      <div style={{ fontSize: '2.5rem', textAlign: 'center', padding: '0.5rem 0' }}>{producto.emoji}</div>
      <div style={{ fontWeight: 600, fontSize: '0.9rem', lineHeight: 1.3 }}>{producto.nombre}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '0.5rem' }}>
        <span style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--azul)' }}>${producto.precio}</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--gris)' }}>Stock: {producto.stock}</span>
      </div>
      <button
        className="btn primario"
        style={{ width: '100%', justifyContent: 'center', marginTop: '0.25rem', fontSize: '0.85rem' }}
        onClick={() => onAgregar(producto)}
      >
        {enCarrito ? `En carrito (${enCarrito.qty})` : '+ Agregar'}
      </button>
    </div>
  )
})

// ── Panel del carrito ──────────────────────────────────────────────────────

function PanelCarrito() {
  const { items, dispatch, total, cantidad } = useCart()

  return (
    <div style={{
      background: 'white', border: '1px solid var(--borde)', borderRadius: 'var(--radio)',
      overflow: 'hidden', boxShadow: 'var(--sombra)', position: 'sticky', top: '1rem',
    }}>
      <div style={{
        background: 'var(--azul)', color: 'white', padding: '1rem 1.25rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontWeight: 700 }}>🛒 Carrito</span>
        {cantidad > 0 && (
          <span style={{ background: 'rgba(255,255,255,0.25)', borderRadius: 999, padding: '0.15rem 0.6rem', fontSize: '0.8rem', fontWeight: 700 }}>
            {cantidad} {cantidad === 1 ? 'item' : 'items'}
          </span>
        )}
      </div>

      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', minHeight: 120 }}>
        {items.length === 0 && (
          <p style={{ color: 'var(--gris)', fontSize: '0.875rem', textAlign: 'center', padding: '1.5rem 0' }}>
            Tu carrito está vacío
          </p>
        )}
        {items.map(item => (
          <div key={item.id} style={{
            display: 'flex', alignItems: 'center', gap: '0.625rem',
            padding: '0.5rem 0', borderBottom: '1px solid var(--borde)',
          }}>
            <span style={{ fontSize: '1.4rem' }}>{item.emoji}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {item.nombre}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--gris)' }}>${item.precio} c/u</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
              <button className="qty-btn" onClick={() => dispatch({ type: 'SET_QTY', id: item.id, qty: item.qty - 1 })}>−</button>
              <span style={{ fontFamily: 'var(--fuente-mono)', fontWeight: 700, minWidth: '1.25rem', textAlign: 'center', fontSize: '0.875rem' }}>{item.qty}</span>
              <button className="qty-btn" onClick={() => dispatch({ type: 'SET_QTY', id: item.id, qty: item.qty + 1 })}>+</button>
            </div>
            <span style={{ fontSize: '0.875rem', fontWeight: 700, minWidth: '3rem', textAlign: 'right' }}>
              ${item.precio * item.qty}
            </span>
          </div>
        ))}
      </div>

      {items.length > 0 && (
        <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid var(--borde)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1rem' }}>
            <span>Total</span>
            <span style={{ color: 'var(--azul)' }}>${total}</span>
          </div>
          <button className="btn primario" style={{ justifyContent: 'center', width: '100%' }}>Ir a pagar →</button>
          <button className="btn secundario" style={{ justifyContent: 'center', width: '100%', fontSize: '0.8rem' }} onClick={() => dispatch({ type: 'CLEAR' })}>
            Vaciar carrito
          </button>
        </div>
      )}
    </div>
  )
}

// ── Página principal ──────────────────────────────────────────────────────

const HOOKS_USADOS = ['useState', 'useEffect', 'useRef', 'useMemo', 'useCallback', 'useReducer', 'useContext', 'React.memo', 'useDebounce']

function TiendaInterna() {
  const { dispatch } = useCart()

  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const [orden, setOrden] = useState('default')
  const [cargando, setCargando] = useState(true)
  const [toast, setToast] = useState(null)
  const [hookActivo, setHookActivo] = useState(null)   // modal

  const inputRef = useRef(null)

  // useDebounce: retrasa el filtrado 300ms después de que el usuario deja de escribir
  const busquedaDebounced = useDebounce(busqueda, 300)

  useEffect(() => {
    const t = setTimeout(() => setCargando(false), 800)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2000)
    return () => clearTimeout(t)
  }, [toast])

  const productosFiltrados = useMemo(() => {
    let lista = PRODUCTOS
    if (categoria !== 'Todas') lista = lista.filter(p => p.categoria === categoria)
    if (busquedaDebounced.trim()) lista = lista.filter(p => p.nombre.toLowerCase().includes(busquedaDebounced.toLowerCase()))
    if (orden === 'precio-asc') return [...lista].sort((a, b) => a.precio - b.precio)
    if (orden === 'precio-desc') return [...lista].sort((a, b) => b.precio - a.precio)
    if (orden === 'nombre') return [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre))
    return lista
  }, [categoria, busquedaDebounced, orden])

  const handleAgregar = useCallback((producto) => {
    dispatch({ type: 'ADD', producto })
    setToast(`${producto.emoji} ${producto.nombre} agregado`)
  }, [dispatch])

  const cerrarModal = useCallback(() => setHookActivo(null), [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Hooks badge — cada uno abre su modal */}
      <div style={{
        background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
        borderRadius: 'var(--radio)', padding: '1rem 1.5rem',
        display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap',
      }}>
        <span style={{ color: 'white', fontWeight: 700, fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
          Hooks en uso:
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {HOOKS_USADOS.map(h => (
            <button
              key={h}
              onClick={() => setHookActivo(h)}
              style={{
                background: 'rgba(255,255,255,0.15)',
                color: 'white',
                borderRadius: 999,
                padding: '0.2rem 0.65rem',
                fontSize: '0.78rem',
                fontFamily: 'var(--fuente-mono)',
                fontWeight: 600,
                border: '1px solid rgba(255,255,255,0.25)',
                cursor: 'pointer',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.3)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)' }}
            >
              {h}
            </button>
          ))}
        </div>
        <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.75rem', marginLeft: 'auto' }}>
          clic para ver detalles
        </span>
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <input
            ref={inputRef}
            className="input"
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
        </div>
        <select className="input" style={{ width: 'auto' }} value={orden} onChange={e => setOrden(e.target.value)}>
          <option value="default">Ordenar por defecto</option>
          <option value="precio-asc">Precio: menor a mayor</option>
          <option value="precio-desc">Precio: mayor a menor</option>
          <option value="nombre">Nombre A-Z</option>
        </select>
        <button
          className="btn secundario"
          onClick={() => { setBusqueda(''); setCategoria('Todas'); setOrden('default'); inputRef.current?.focus() }}
          style={{ whiteSpace: 'nowrap' }}
        >
          Limpiar
        </button>
      </div>

      {/* Categorias */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
        {CATEGORIAS.map(cat => (
          <button
            key={cat}
            className={`btn ${categoria === cat ? 'primario' : 'secundario'}`}
            style={{ fontSize: '0.82rem', padding: '0.35rem 0.85rem' }}
            onClick={() => setCategoria(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Layout: productos + carrito */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem', alignItems: 'start' }}>
        <div>
          {cargando ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--gris)' }}>Cargando productos...</div>
          ) : productosFiltrados.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--gris)' }}>
              Sin resultados para "<strong>{busqueda}</strong>" en {categoria}
            </div>
          ) : (
            <>
              <div style={{ fontSize: '0.82rem', color: 'var(--gris)', marginBottom: '0.75rem' }}>
                {productosFiltrados.length} {productosFiltrados.length === 1 ? 'producto' : 'productos'}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
                {productosFiltrados.map(p => (
                  <TarjetaProducto key={p.id} producto={p} onAgregar={handleAgregar} />
                ))}
              </div>
            </>
          )}
        </div>
        <PanelCarrito />
      </div>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)',
          background: 'var(--gris-oscuro)', color: 'white', padding: '0.625rem 1.25rem',
          borderRadius: 999, fontSize: '0.875rem', fontWeight: 500,
          boxShadow: '0 4px 16px rgba(0,0,0,0.2)', zIndex: 999, whiteSpace: 'nowrap',
        }}>
          {toast}
        </div>
      )}

      {/* Modal */}
      {hookActivo && <HookModal hook={hookActivo} onClose={cerrarModal} />}
    </div>
  )
}

export default function Tienda() {
  return (
    <CartProvider>
      <TiendaInterna />
    </CartProvider>
  )
}

import { createContext, useContext, useState } from 'react'

// ---- Contexto de carrito (demo inline) ----
const CarritoContext = createContext(null)

function CarritoProvider({ children }) {
  const [items, setItems] = useState([])

  const agregar = (producto) => {
    setItems(prev => {
      const existente = prev.find(i => i.id === producto.id)
      if (existente) return prev.map(i => i.id === producto.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...producto, qty: 1 }]
    })
  }

  const eliminar = (id) => setItems(prev => prev.filter(i => i.id !== id))

  const total = items.reduce((acc, i) => acc + i.precio * i.qty, 0)

  return (
    <CarritoContext.Provider value={{ items, agregar, eliminar, total }}>
      {children}
    </CarritoContext.Provider>
  )
}

function useCarrito() {
  const ctx = useContext(CarritoContext)
  if (!ctx) throw new Error('useCarrito debe usarse dentro de CarritoProvider')
  return ctx
}

// ---- Componentes consumidores ----
const PRODUCTOS_TIENDA = [
  { id: 1, nombre: 'Teclado mecanico', precio: 89 },
  { id: 2, nombre: 'Mouse ergonomico', precio: 45 },
  { id: 3, nombre: 'Monitor 4K', precio: 399 },
]

function CatalogoProductos() {
  const { agregar } = useCarrito()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {PRODUCTOS_TIENDA.map(p => (
        <div key={p.id} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0.625rem 0.875rem',
          background: 'var(--gris-claro)',
          borderRadius: 'var(--radio)',
          border: '1px solid var(--borde)',
        }}>
          <span style={{ fontWeight: 500 }}>{p.nombre}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ color: 'var(--azul)', fontWeight: 700 }}>${p.precio}</span>
            <button className="btn primario" style={{ fontSize: '0.8rem', padding: '0.3rem 0.7rem' }} onClick={() => agregar(p)}>
              + Agregar
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

function ResumenCarrito() {
  const { items, eliminar, total } = useCarrito()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {items.length === 0 && (
        <p style={{ color: 'var(--gris)', fontSize: '0.9rem' }}>Carrito vacio</p>
      )}
      {items.map(i => (
        <div key={i.id} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0.5rem 0.875rem',
          background: 'var(--azul-claro)',
          borderRadius: 'var(--radio)',
          border: '1px solid var(--azul-borde)',
          fontSize: '0.9rem',
        }}>
          <span>{i.nombre} x{i.qty}</span>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <span style={{ fontWeight: 700 }}>${i.precio * i.qty}</span>
            <button
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--rojo)', fontSize: '1rem' }}
              onClick={() => eliminar(i.id)}
            >
              x
            </button>
          </div>
        </div>
      ))}
      {items.length > 0 && (
        <div style={{ fontWeight: 700, textAlign: 'right', paddingTop: '0.5rem', borderTop: '1px solid var(--borde)' }}>
          Total: ${total}
        </div>
      )}
    </div>
  )
}

export default function UseContextHook() {
  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo"><code>useContext</code></h1>
        <p className="seccion-subtitulo">
          Lee el valor del contexto mas cercano. Evita prop drilling — cualquier componente dentro del Provider puede consumir el contexto directamente.
        </p>
        <div className="callout info">
          <strong>Sintaxis:</strong> <code>const valor = useContext(MiContexto)</code>
        </div>
      </div>

      {/* El problema: prop drilling */}
      <div className="page-section">
        <div className="section-label">El problema — prop drilling</div>
        <pre className="codigo">{`// Sin contexto, tienes que pasar props por cada nivel
<App carrito={carrito}>
  <Layout carrito={carrito}>
    <Navbar carrito={carrito}>
      <BotonCarrito carrito={carrito} />  {/* solo aqui se usa */}
    </Navbar>
  </Layout>
</App>`}</pre>
      </div>

      {/* La solucion: context */}
      <div className="page-section">
        <div className="section-label">La solucion — Context + useContext</div>
        <pre className="codigo">{`// 1. Crear el contexto
const CarritoContext = createContext(null)

// 2. Proveer el contexto en el arbol
function CarritoProvider({ children }) {
  const [items, setItems] = useState([])
  return (
    <CarritoContext.Provider value={{ items, agregar, eliminar }}>
      {children}
    </CarritoContext.Provider>
  )
}

// 3. Consumir en cualquier componente descendiente
function BotonCarrito() {
  const { items } = useContext(CarritoContext)
  return <button>Carrito ({items.length})</button>
}`}</pre>
      </div>

      {/* Demo */}
      <div className="page-section">
        <div className="section-label">Demo — carrito con context</div>
        <CarritoProvider>
          <div className="demo">
            <div className="grid-2" style={{ gap: '1.5rem' }}>
              <div>
                <div className="section-label" style={{ marginBottom: '0.75rem' }}>Catalogo</div>
                <CatalogoProductos />
              </div>
              <div>
                <div className="section-label" style={{ marginBottom: '0.75rem' }}>Carrito</div>
                <ResumenCarrito />
              </div>
            </div>
          </div>
        </CarritoProvider>
        <p style={{ fontSize: '0.85rem', color: 'var(--gris)', marginTop: '0.75rem' }}>
          <code>CatalogoProductos</code> y <code>ResumenCarrito</code> consumen el mismo contexto sin pasarse props entre si.
        </p>
      </div>

      {/* Custom hook */}
      <div className="page-section">
        <div className="section-label">Patron recomendado — custom hook</div>
        <pre className="codigo">{`// Encapsula useContext en un hook propio
function useCarrito() {
  const ctx = useContext(CarritoContext)
  if (!ctx) throw new Error('Debe usarse dentro de CarritoProvider')
  return ctx
}

// Uso limpio en cualquier componente
const { items, agregar } = useCarrito()`}</pre>
        <div className="callout ok" style={{ marginTop: '0.75rem' }}>
          Este patron detecta errores temprano si olvidas agregar el Provider, y oculta el detalle de implementacion del contexto.
        </div>
      </div>
    </div>
  )
}

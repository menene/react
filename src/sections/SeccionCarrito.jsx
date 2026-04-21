import { useState } from 'react'
import { PRODUCTOS } from '../tabla/datos'

export default function SeccionCarrito() {
  const [carrito, setCarrito] = useState([]) // [{ producto, cantidad }]
  const [confirmado, setConfirmado] = useState(false)

  function agregar(producto) {
    setCarrito(prev => {
      const existe = prev.find(i => i.producto.id === producto.id)
      if (existe) {
        return prev.map(i =>
          i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i
        )
      }
      return [...prev, { producto, cantidad: 1 }]
    })
    setConfirmado(false)
  }

  function cambiarCantidad(id, delta) {
    setCarrito(prev =>
      prev
        .map(i => i.producto.id === id ? { ...i, cantidad: i.cantidad + delta } : i)
        .filter(i => i.cantidad > 0)
    )
  }

  function vaciar() { setCarrito([]) }

  function confirmar() {
    setConfirmado(true)
    setCarrito([])
  }

  const total         = carrito.reduce((s, i) => s + i.producto.precio * i.cantidad, 0)
  const cantidadItems = carrito.reduce((s, i) => s + i.cantidad, 0)

  return (
    <div className="carrito-layout">

      {/* ── Catálogo ── */}
      <div>
        <h2 className="section-label">Catálogo</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {PRODUCTOS.map(producto => {
            const enCarrito = carrito.find(i => i.producto.id === producto.id)
            return (
              <div
                key={producto.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.875rem 1rem',
                  background: 'white',
                  border: '1px solid var(--borde)',
                  borderRadius: 'var(--radio)',
                  opacity: !producto.enStock ? 0.45 : 1,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>{producto.nombre}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--gris)' }}>{producto.categoria}</div>
                </div>
                <div style={{ fontWeight: '700', color: 'var(--azul)', fontSize: '0.95rem', minWidth: '5rem', textAlign: 'right' }}>
                  Q{producto.precio.toLocaleString()}
                </div>
                {producto.enStock ? (
                  <button
                    className={`btn ${enCarrito ? 'secundario' : 'primario'}`}
                    style={{ fontSize: '0.8rem', padding: '0.4rem 0.75rem', minWidth: '6.5rem' }}
                    onClick={() => agregar(producto)}
                  >
                    {enCarrito ? `+ agregar (${enCarrito.cantidad})` : 'Agregar'}
                  </button>
                ) : (
                  <span className="badge rojo" style={{ minWidth: '6.5rem', textAlign: 'center' }}>Agotado</span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Carrito ── */}
      <div>
        <h2 className="section-label">
          Carrito {cantidadItems > 0 && <span className="badge verde">{cantidadItems}</span>}
        </h2>
        <div style={{
          background: 'white',
          border: '1px solid var(--borde)',
          borderRadius: 'var(--radio)',
          overflow: 'hidden',
          position: 'sticky',
          top: '1rem',
        }}>
          {confirmado && (
            <div className="callout ok" style={{ margin: '1rem', borderRadius: 'var(--radio)' }}>
              ¡Orden confirmada!
            </div>
          )}

          {carrito.length === 0 && !confirmado && (
            <p style={{ color: 'var(--gris)', padding: '2.5rem', textAlign: 'center', fontStyle: 'italic' }}>
              El carrito está vacío
            </p>
          )}

          {carrito.length > 0 && (
            <>
              <div>
                {carrito.map(({ producto, cantidad }) => (
                  <div
                    key={producto.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem 1rem',
                      borderBottom: '1px solid var(--borde)',
                    }}
                  >
                    <span style={{ flex: 1, fontSize: '0.85rem' }}>{producto.nombre}</span>

                    {/* Cantidad */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <button onClick={() => cambiarCantidad(producto.id, -1)} className="qty-btn">−</button>
                      <span style={{ minWidth: '1.5rem', textAlign: 'center', fontWeight: '600', fontSize: '0.9rem' }}>
                        {cantidad}
                      </span>
                      <button onClick={() => cambiarCantidad(producto.id, +1)} className="qty-btn">+</button>
                    </div>

                    <span style={{ minWidth: '4.5rem', textAlign: 'right', fontWeight: '600', fontSize: '0.85rem' }}>
                      Q{(producto.precio * cantidad).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                background: 'var(--gris-claro)',
                fontWeight: '700',
              }}>
                <span>Total</span>
                <span style={{ fontSize: '1.25rem', color: 'var(--azul)' }}>Q{total.toLocaleString()}</span>
              </div>

              {/* Acciones */}
              <div style={{ padding: '0.875rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <button className="btn primario" style={{ width: '100%' }} onClick={confirmar}>
                  Confirmar orden
                </button>
                <button className="btn secundario" style={{ width: '100%' }} onClick={vaciar}>
                  Vaciar carrito
                </button>
              </div>
            </>
          )}
        </div>
      </div>

    </div>
  )
}

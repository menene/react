import { useParams, useNavigate, Link } from 'react-router-dom'
import { PRODUCTOS } from '../tabla/datos'

export default function ProductoDetalle() {
  // useParams extrae el segmento dinámico :id de la URL
  const { id }     = useParams()
  const navigate   = useNavigate()
  const producto   = PRODUCTOS.find(p => p.id === Number(id))
  const relacionados = PRODUCTOS.filter(p => p.id !== producto?.id && p.categoria === producto?.categoria).slice(0, 3)

  if (!producto) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
        <h2 style={{ marginBottom: '0.5rem' }}>Producto no encontrado</h2>
        <p style={{ color: 'var(--gris)', marginBottom: '1.5rem' }}>
          No existe un producto con ID <code>{id}</code>
        </p>
        <Link to="/productos" className="btn primario">Ver todos los productos</Link>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

      {/* Breadcrumb */}
      <nav style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gris)' }}>
        <Link to="/productos" style={{ color: 'var(--azul)', textDecoration: 'none' }}>Productos</Link>
        <span>/</span>
        <span style={{ color: 'var(--gris-oscuro)' }}>{producto.nombre}</span>
      </nav>

      {/* Header del producto */}
      <div style={{
        background: 'white', border: '1px solid var(--borde)',
        borderRadius: 'var(--radio)', padding: '2rem',
        display: 'grid', gridTemplateColumns: '1fr auto', gap: '1.5rem', alignItems: 'start',
      }}>
        <div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--gris)', fontFamily: 'var(--fuente-mono)' }}>{producto.sku}</span>
            <span className={`badge ${producto.enStock ? 'verde' : 'rojo'}`}>
              {producto.enStock ? 'En stock' : 'Agotado'}
            </span>
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>{producto.nombre}</h1>
          <p style={{ color: 'var(--gris)', fontSize: '0.9rem', marginBottom: '1rem' }}>{producto.descripcion}</p>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--azul)' }}>
              Q{producto.precio.toLocaleString()}
            </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--gris)' }}>
              Garantía: {producto.garantia}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '160px' }}>
          <button
            className="btn primario"
            disabled={!producto.enStock}
            style={{ opacity: producto.enStock ? 1 : 0.45 }}
          >
            {producto.enStock ? 'Agregar al carrito' : 'Sin stock'}
          </button>
          {/* useNavigate(-1) vuelve a la página anterior del historial */}
          <button className="btn secundario" onClick={() => navigate(-1)}>
            ← Volver
          </button>
        </div>
      </div>

      {/* Especificaciones */}
      <div style={{ background: 'white', border: '1px solid var(--borde)', borderRadius: 'var(--radio)', overflow: 'hidden' }}>
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--borde)', fontWeight: '600', fontSize: '0.9rem' }}>
          Especificaciones
        </div>
        <table className="tabla">
          <tbody>
            {[
              { label: 'Marca',     valor: producto.marca },
              { label: 'Categoría', valor: producto.categoria },
              { label: 'Garantía',  valor: producto.garantia },
              { label: 'SKU',       valor: producto.sku },
            ].map(({ label, valor }) => (
              <tr key={label}>
                <td style={{ fontWeight: '500', width: '150px', color: 'var(--gris)' }}>{label}</td>
                <td>{valor}</td>
              </tr>
            ))}
            {producto.specs.map((spec, i) => (
              <tr key={i}>
                <td style={{ color: 'var(--gris)' }}>Especificación {i + 1}</td>
                <td>{spec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Productos relacionados */}
      {relacionados.length > 0 && (
        <div>
          <h2 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--gris)' }}>
            MÁS EN {producto.categoria.toUpperCase()}
          </h2>
          <div className="grid-3">
            {relacionados.map(r => (
              <Link
                key={r.id}
                to={`/productos/${r.id}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div style={{
                  background: 'white', border: '1px solid var(--borde)',
                  borderRadius: 'var(--radio)', padding: '1rem',
                  transition: 'box-shadow 0.15s',
                }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                >
                  <div style={{ fontWeight: '500', fontSize: '0.9rem', marginBottom: '0.3rem' }}>{r.nombre}</div>
                  <div style={{ color: 'var(--azul)', fontWeight: '700' }}>Q{r.precio.toLocaleString()}</div>
                  <div style={{ marginTop: '0.5rem' }}>
                    <span className={`badge ${r.enStock ? 'verde' : 'rojo'}`}>
                      {r.enStock ? 'En stock' : 'Agotado'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}

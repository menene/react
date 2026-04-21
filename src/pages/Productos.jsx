import { Link, useSearchParams } from 'react-router-dom'
import { PRODUCTOS } from '../tabla/datos'

const CATEGORIAS = ['Todas', ...new Set(PRODUCTOS.map(p => p.categoria))]

export default function Productos() {
  // useSearchParams sincroniza los filtros con la URL
  // → /productos?busqueda=laptop&categoria=Computadoras&stock=true
  const [params, setParams] = useSearchParams()

  const busqueda  = params.get('busqueda')  ?? ''
  const categoria = params.get('categoria') ?? 'Todas'
  const soloStock = params.get('stock')     === 'true'

  function setParam(key, value) {
    setParams(prev => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    })
  }

  const filtrados = PRODUCTOS.filter(p => {
    const matchNombre    = p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    const matchCategoria = categoria === 'Todas' || p.categoria === categoria
    const matchStock     = soloStock ? p.enStock : true
    return matchNombre && matchCategoria && matchStock
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: '700' }}>Productos</h1>
        <span style={{ fontSize: '0.85rem', color: 'var(--gris)' }}>
          {filtrados.length} de {PRODUCTOS.length} resultados
        </span>
      </div>

      {/* Filtros — se reflejan en la URL */}
      <div className="filtros">
        <input
          className="input"
          style={{ maxWidth: '240px' }}
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={e => setParam('busqueda', e.target.value)}
        />
        <select
          className="input"
          style={{ maxWidth: '180px' }}
          value={categoria}
          onChange={e => setParam('categoria', e.target.value === 'Todas' ? '' : e.target.value)}
        >
          {CATEGORIAS.map(c => <option key={c}>{c}</option>)}
        </select>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={soloStock}
            onChange={e => setParam('stock', e.target.checked ? 'true' : '')}
          />
          Solo en stock
        </label>
        {(busqueda || categoria !== 'Todas' || soloStock) && (
          <button
            className="btn secundario"
            style={{ fontSize: '0.8rem' }}
            onClick={() => setParams({})}
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* URL actual — para que vean cómo cambia */}
      <div style={{
        fontFamily: 'var(--fuente-mono)', fontSize: '0.78rem',
        background: '#1e293b', color: '#94a3b8',
        padding: '0.625rem 1rem', borderRadius: 'var(--radio)',
      }}>
        <span style={{ color: '#64748b' }}>URL actual: </span>
        <span style={{ color: '#e2e8f0' }}>
          /productos{params.toString() ? `?${params.toString()}` : ''}
        </span>
      </div>

      {/* Tabla */}
      {filtrados.length === 0 ? (
        <p style={{ color: 'var(--gris)', textAlign: 'center', padding: '3rem', fontStyle: 'italic' }}>
          Sin resultados. <button className="btn secundario" style={{ marginLeft: '0.5rem' }} onClick={() => setParams({})}>Limpiar filtros</button>
        </p>
      ) : (
        <table className="tabla" style={{ background: 'white' }}>
          <thead>
            <tr>
              <th>#</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Marca</th>
              <th style={{ textAlign: 'right' }}>Precio</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map(p => (
              <tr key={p.id} style={{ cursor: 'pointer' }}>
                <td style={{ color: 'var(--gris)', fontSize: '0.8rem' }}>{p.id}</td>
                <td>
                  {/* Link navega a la ruta dinámica /productos/:id */}
                  <Link
                    to={`/productos/${p.id}`}
                    style={{ color: 'var(--azul)', fontWeight: '500', textDecoration: 'none' }}
                  >
                    {p.nombre}
                  </Link>
                </td>
                <td style={{ color: 'var(--gris)', fontSize: '0.875rem' }}>{p.categoria}</td>
                <td style={{ color: 'var(--gris)', fontSize: '0.875rem' }}>{p.marca}</td>
                <td style={{ textAlign: 'right', fontWeight: '600' }}>Q{p.precio.toLocaleString()}</td>
                <td>
                  <span className={`badge ${p.enStock ? 'verde' : 'rojo'}`}>
                    {p.enStock ? 'En stock' : 'Agotado'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

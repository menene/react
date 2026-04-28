import { useState, useMemo } from 'react'

const NOMBRES = ['Alice', 'Bob', 'Carlos', 'Diana', 'Eduardo', 'Fernanda', 'Gabriel', 'Hana', 'Ivan', 'Julia']

// Genera una lista grande de productos falsos
function generarProductos(n) {
  return Array.from({ length: n }, (_, i) => ({
    id: i + 1,
    nombre: `${NOMBRES[i % NOMBRES.length]} Pro ${Math.floor(i / NOMBRES.length) + 1}`,
    precio: Math.round(50 + Math.random() * 950),
    categoria: ['Tech', 'Ropa', 'Hogar', 'Libros'][i % 4],
  }))
}

const PRODUCTOS = generarProductos(500)

function simularCalculo(lista, filtro) {
  // Simula un calculo costoso (ordenar + filtrar una lista grande)
  let resultado = lista
  if (filtro) resultado = lista.filter(p => p.nombre.toLowerCase().includes(filtro.toLowerCase()))
  return [...resultado].sort((a, b) => a.precio - b.precio).slice(0, 10)
}

export default function UseMemo() {
  const [filtro, setFiltro] = useState('')
  const [tema, setTema] = useState('azul')

  // Sin useMemo, simularCalculo corre en CADA render (incluso al cambiar 'tema')
  const resultados = useMemo(() => simularCalculo(PRODUCTOS, filtro), [filtro])

  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo"><code>useMemo</code></h1>
        <p className="seccion-subtitulo">
          Memoriza el resultado de un calculo costoso. Solo lo recalcula cuando cambian sus dependencias.
        </p>
        <div className="callout info">
          <strong>Sintaxis:</strong> <code>const valor = useMemo(() =&gt; calculo(), [deps])</code>
        </div>
      </div>

      {/* Demo */}
      <div className="page-section">
        <div className="section-label">Demo — filtrar 500 productos</div>
        <div className="demo" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              className="input"
              style={{ maxWidth: 280 }}
              placeholder="Filtrar por nombre..."
              value={filtro}
              onChange={e => setFiltro(e.target.value)}
            />
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--gris)' }}>Cambiar tema (sin recalcular):</span>
              {['azul', 'verde', 'rojo'].map(t => (
                <button
                  key={t}
                  className={`btn ${tema === t ? 'primario' : 'secundario'}`}
                  style={{ fontSize: '0.8rem', padding: '0.3rem 0.7rem' }}
                  onClick={() => setTema(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="callout info">
            Calculando sobre <strong>500 productos</strong>. El calculo solo re-ejecuta cuando cambia el filtro, no al cambiar el tema.
          </div>

          <table className="tabla">
            <thead>
              <tr><th>#</th><th>Nombre</th><th>Categoria</th><th>Precio</th></tr>
            </thead>
            <tbody>
              {resultados.length === 0 && (
                <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--gris)' }}>Sin resultados</td></tr>
              )}
              {resultados.map(p => (
                <tr key={p.id}>
                  <td style={{ color: 'var(--gris)' }}>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td><span className="badge verde">{p.categoria}</span></td>
                  <td style={{ fontWeight: 600 }}>${p.precio}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ fontSize: '0.8rem', color: 'var(--gris)' }}>
            Mostrando top 10 mas baratos del filtro actual (de {PRODUCTOS.length} productos).
          </p>
        </div>
        <pre className="codigo">{`// El calculo corre SOLO cuando cambia 'filtro'
const resultados = useMemo(
  () => simularCalculo(PRODUCTOS, filtro),
  [filtro]   // 'tema' no esta en las deps → cambiar tema no recalcula
)`}</pre>
      </div>

      {/* Guia */}
      <div className="page-section">
        <div className="section-label">¿Cuándo usar useMemo?</div>
        <div className="callout ok">
          <strong>Usa useMemo cuando:</strong> el calculo es costoso (ordenar/filtrar listas grandes, transformaciones complejas) y hay renders frecuentes no relacionados.
        </div>
        <div className="callout warn" style={{ marginTop: '0.75rem' }}>
          <strong>No lo sobre-uses:</strong> useMemo tiene un costo propio. Para calculos simples, React es suficientemente rapido sin el.
        </div>
        <pre className="codigo" style={{ marginTop: '0.75rem' }}>{`// Si: calculo costoso
const lista = useMemo(() => datos.filter(...).sort(...), [datos, filtro])

// No necesario: calculo trivial
const doble = useMemo(() => n * 2, [n])   // innecesario`}</pre>
      </div>
    </div>
  )
}

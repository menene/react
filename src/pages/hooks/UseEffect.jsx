import { useState, useEffect } from 'react'

// --- Demo 1: reloj en tiempo real ---
function Reloj() {
  const [hora, setHora] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setHora(new Date()), 1000)
    return () => clearInterval(id)   // cleanup al desmontar
  }, [])                              // [] → solo al montar

  return (
    <span style={{ fontFamily: 'var(--fuente-mono)', fontSize: '1.5rem', fontWeight: 700 }}>
      {hora.toLocaleTimeString()}
    </span>
  )
}

// --- Demo 2: fetch simulado ---
function FetchSimulado({ userId }) {
  const [estado, setEstado] = useState('idle')
  const [datos, setDatos] = useState(null)

  useEffect(() => {
    setEstado('loading')
    setDatos(null)
    const timer = setTimeout(() => {
      setDatos({ id: userId, nombre: `Usuario #${userId}`, activo: userId % 2 === 0 })
      setEstado('ok')
    }, 1200)
    return () => clearTimeout(timer)
  }, [userId])

  if (estado === 'loading') return <div style={{ color: 'var(--gris)' }}>Cargando usuario {userId}...</div>
  if (!datos) return null
  return (
    <div className="callout ok">
      ID: <strong>{datos.id}</strong> — {datos.nombre} — {datos.activo ? 'Activo' : 'Inactivo'}
    </div>
  )
}

// --- Demo 3: escuchar evento del DOM ---
function AnchoVentana() {
  const [ancho, setAncho] = useState(window.innerWidth)

  useEffect(() => {
    const handler = () => setAncho(window.innerWidth)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return (
    <span style={{ fontFamily: 'var(--fuente-mono)', fontWeight: 700, color: 'var(--azul)' }}>
      {ancho}px
    </span>
  )
}

export default function UseEffect() {
  const [userId, setUserId] = useState(1)
  const [mostrarReloj, setMostrarReloj] = useState(true)

  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo"><code>useEffect</code></h1>
        <p className="seccion-subtitulo">
          Sincroniza un componente con sistemas externos: timers, fetch, suscripciones al DOM, etc.
        </p>
        <div className="callout info">
          <strong>Sintaxis:</strong> <code>{'useEffect(() => { /* efecto */ return () => { /* cleanup */ } }, [deps])'}</code>
        </div>
      </div>

      {/* Reloj */}
      <div className="page-section">
        <div className="section-label">1 — Sin dependencias [] — se monta una vez</div>
        <div className="demo" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {mostrarReloj && <Reloj />}
            <button className="btn secundario" onClick={() => setMostrarReloj(v => !v)}>
              {mostrarReloj ? 'Desmontar' : 'Montar'} reloj
            </button>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--gris)' }}>
            Al desmontar, el cleanup cancela el <code>setInterval</code> para evitar memory leaks.
          </p>
        </div>
        <pre className="codigo">{`useEffect(() => {
  const id = setInterval(() => setHora(new Date()), 1000)
  return () => clearInterval(id)   // cleanup
}, [])                              // [] = solo al montar`}</pre>
      </div>

      {/* Fetch */}
      <div className="page-section">
        <div className="section-label">2 — Con dependencia [userId] — re-ejecuta al cambiar</div>
        <div className="demo" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {[1, 2, 3, 4].map(id => (
              <button
                key={id}
                className={`btn ${userId === id ? 'primario' : 'secundario'}`}
                onClick={() => setUserId(id)}
              >
                Usuario {id}
              </button>
            ))}
          </div>
          <FetchSimulado userId={userId} />
        </div>
        <pre className="codigo">{`useEffect(() => {
  setEstado('loading')
  const timer = setTimeout(() => {
    setDatos(fetch(userId))
    setEstado('ok')
  }, 1200)
  return () => clearTimeout(timer)   // cancela si userId cambia antes
}, [userId])`}</pre>
      </div>

      {/* Resize */}
      <div className="page-section">
        <div className="section-label">3 — Suscripción a evento del DOM</div>
        <div className="demo">
          Ancho de la ventana: <AnchoVentana />
          <p style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--gris)' }}>
            Redimensiona la ventana para ver el valor actualizar en tiempo real.
          </p>
        </div>
        <pre className="codigo">{`useEffect(() => {
  const handler = () => setAncho(window.innerWidth)
  window.addEventListener('resize', handler)
  return () => window.removeEventListener('resize', handler)
}, [])`}</pre>
      </div>

      {/* Tabla de deps */}
      <div className="page-section">
        <div className="section-label">Resumen — array de dependencias</div>
        <div className="demo" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="tabla">
            <thead>
              <tr>
                <th>deps</th>
                <th>Cuándo se ejecuta el efecto</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>sin segundo argumento</code></td><td>Cada render</td></tr>
              <tr><td><code>[]</code></td><td>Solo al montar (y cleanup al desmontar)</td></tr>
              <tr><td><code>[a, b]</code></td><td>Al montar y cada vez que cambia <code>a</code> o <code>b</code></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

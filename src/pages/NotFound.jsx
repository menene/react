import { useNavigate, useLocation, Link } from 'react-router-dom'

export default function NotFound() {
  const navigate  = useNavigate()
  const location  = useLocation()

  return (
    <div style={{ textAlign: 'center', padding: '4rem 2rem', maxWidth: '480px', margin: '0 auto' }}>

      <div style={{ fontSize: '5rem', marginBottom: '1rem', lineHeight: 1 }}>404</div>

      <h1 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '0.5rem' }}>
        Página no encontrada
      </h1>

      <p style={{ color: 'var(--gris)', marginBottom: '0.5rem' }}>
        La ruta que intentaste visitar no existe.
      </p>

      {/* useLocation — muestra el pathname que falló */}
      <div style={{
        fontFamily: 'var(--fuente-mono)', fontSize: '0.85rem',
        background: '#1e293b', color: '#f87171',
        padding: '0.625rem 1rem', borderRadius: 'var(--radio)',
        marginBottom: '2rem', display: 'inline-block',
      }}>
        {location.pathname}
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/" className="btn primario">Ir al inicio</Link>
        {/* useNavigate(-1) navega al historial anterior */}
        <button className="btn secundario" onClick={() => navigate(-1)}>
          ← Volver
        </button>
      </div>

    </div>
  )
}

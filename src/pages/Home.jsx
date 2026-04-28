import { Link } from 'react-router-dom'
import { PRODUCTOS, USUARIOS } from '../tabla/datos'

const enStock = PRODUCTOS.filter(p => p.enStock).length

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
        borderRadius: 'var(--radio)',
        padding: '2.5rem',
        color: 'white',
      }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.5rem' }}>
          TechStore UVG
        </h1>
        <p style={{ opacity: 0.85, marginBottom: '1.5rem', fontSize: '1rem' }}>
          Demo de React — Router v6, Context API y los hooks mas comunes en accion
        </p>
        <Link
          to="/productos"
          style={{
            display: 'inline-block',
            background: 'white',
            color: '#2563eb',
            padding: '0.625rem 1.25rem',
            borderRadius: 'var(--radio)',
            fontWeight: '600',
            textDecoration: 'none',
            fontSize: '0.9rem',
          }}
        >
          Ver catálogo →
        </Link>
      </div>

      {/* Stats */}
      <div className="grid-3">
        {[
          { valor: PRODUCTOS.length,   label: 'Productos',        color: 'var(--azul)' },
          { valor: enStock,            label: 'En stock',         color: 'var(--verde)' },
          { valor: USUARIOS.length,    label: 'Usuarios',         color: 'var(--gris-oscuro)' },
        ].map(({ valor, label, color }) => (
          <div key={label} style={{
            background: 'white', border: '1px solid var(--borde)',
            borderRadius: 'var(--radio)', padding: '1.25rem', textAlign: 'center',
          }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color }}>{valor}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Acceso rápido */}
      <div>
        <h2 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--gris)' }}>
          ACCESO RÁPIDO
        </h2>
        <div className="grid-2">
          <Link to="/productos" className="quick-card">
            <div className="quick-icon">📦</div>
            <div>
              <div style={{ fontWeight: '600' }}>Catálogo de productos</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--gris)', marginTop: '0.2rem' }}>
                Busca, filtra y explora los {PRODUCTOS.length} productos
              </div>
            </div>
          </Link>
          <Link to="/usuarios" className="quick-card">
            <div className="quick-icon">👥</div>
            <div>
              <div style={{ fontWeight: '600' }}>Gestión de usuarios</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--gris)', marginTop: '0.2rem' }}>
                {USUARIOS.length} usuarios registrados en el sistema
              </div>
            </div>
          </Link>
          <Link to="/productos/7" className="quick-card">
            <div className="quick-icon">🔗</div>
            <div>
              <div style={{ fontWeight: '600' }}>Ruta dinámica</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--gris)', marginTop: '0.2rem' }}>
                Abre directamente <code>/productos/7</code>
              </div>
            </div>
          </Link>
          <Link to="/esta-ruta-no-existe" className="quick-card">
            <div className="quick-icon">🚫</div>
            <div>
              <div style={{ fontWeight: '600' }}>Ruta wildcard</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--gris)', marginTop: '0.2rem' }}>
                Activa la página 404 con <code>path="*"</code>
              </div>
            </div>
          </Link>
          <Link to="/contexto" className="quick-card">
            <div className="quick-icon">🌐</div>
            <div>
              <div style={{ fontWeight: '600' }}>Context API</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--gris)', marginTop: '0.2rem' }}>
                Prop drilling vs. Context — tema y multilenguaje
              </div>
            </div>
          </Link>
          <Link to="/hooks" className="quick-card">
            <div className="quick-icon">🪝</div>
            <div>
              <div style={{ fontWeight: '600' }}>React Hooks</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--gris)', marginTop: '0.2rem' }}>
                useState, useEffect, useRef, useReducer, useMemo y mas
              </div>
            </div>
          </Link>
        </div>
      </div>

    </div>
  )
}

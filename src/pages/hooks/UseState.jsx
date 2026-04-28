import { useState } from 'react'

export default function UseState() {
  // --- Counter ---
  const [count, setCount] = useState(0)

  // --- Toggle ---
  const [visible, setVisible] = useState(true)

  // --- Controlled input ---
  const [name, setName] = useState('')

  // --- Object state ---
  const [user, setUser] = useState({ nombre: '', rol: 'viewer' })

  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo"><code>useState</code></h1>
        <p className="seccion-subtitulo">
          Agrega estado local a un componente funcional. Cada llamada devuelve el valor actual y un setter.
        </p>
        <div className="callout info">
          <strong>Sintaxis:</strong> <code>const [valor, setValor] = useState(valorInicial)</code>
        </div>
      </div>

      {/* Counter */}
      <div className="page-section">
        <div className="section-label">1 — Estado numérico</div>
        <div className="demo">
          <div className="contador">
            <button className="btn secundario" onClick={() => setCount(c => c - 1)}>−</button>
            <span className="contador-valor">{count}</span>
            <button className="btn primario" onClick={() => setCount(c => c + 1)}>+</button>
            <button className="btn secundario" onClick={() => setCount(0)} style={{ marginLeft: '0.5rem' }}>Reset</button>
          </div>
        </div>
        <pre className="codigo">{`const [count, setCount] = useState(0)

// Usar función actualizadora (recomendado cuando el nuevo valor depende del anterior)
setCount(c => c + 1)`}</pre>
      </div>

      {/* Toggle */}
      <div className="page-section">
        <div className="section-label">2 — Estado booleano (toggle)</div>
        <div className="demo">
          <button className="btn primario" onClick={() => setVisible(v => !v)}>
            {visible ? 'Ocultar' : 'Mostrar'} mensaje
          </button>
          {visible && (
            <div className="callout ok" style={{ marginTop: '1rem' }}>
              Este mensaje se muestra u oculta con estado booleano.
            </div>
          )}
        </div>
        <pre className="codigo">{`const [visible, setVisible] = useState(true)

<button onClick={() => setVisible(v => !v)}>Toggle</button>
{visible && <p>Contenido condicional</p>}`}</pre>
      </div>

      {/* Controlled input */}
      <div className="page-section">
        <div className="section-label">3 — Input controlado</div>
        <div className="demo" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input
            className="input"
            placeholder="Escribe tu nombre..."
            value={name}
            onChange={e => setName(e.target.value)}
          />
          {name && (
            <div style={{ color: 'var(--gris)' }}>
              Hola, <strong>{name}</strong>! ({name.length} caracteres)
            </div>
          )}
        </div>
        <pre className="codigo">{`const [name, setName] = useState('')

<input
  value={name}
  onChange={e => setName(e.target.value)}
/>`}</pre>
      </div>

      {/* Object state */}
      <div className="page-section">
        <div className="section-label">4 — Estado con objeto</div>
        <div className="demo" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input
            className="input"
            placeholder="Nombre de usuario..."
            value={user.nombre}
            onChange={e => setUser(u => ({ ...u, nombre: e.target.value }))}
          />
          <select
            className="input"
            value={user.rol}
            onChange={e => setUser(u => ({ ...u, rol: e.target.value }))}
          >
            <option value="viewer">Viewer</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
          {user.nombre && (
            <div className="callout info">
              <strong>{user.nombre}</strong> — rol: <code>{user.rol}</code>
            </div>
          )}
        </div>
        <pre className="codigo">{`const [user, setUser] = useState({ nombre: '', rol: 'viewer' })

// Al actualizar objetos, siempre hacer spread del estado anterior
setUser(u => ({ ...u, rol: e.target.value }))`}</pre>
        <div className="callout warn" style={{ marginTop: '0.75rem' }}>
          <strong>Importante:</strong> React no hace merge automatico. Siempre usa spread (<code>...prev</code>) para preservar las otras propiedades.
        </div>
      </div>
    </div>
  )
}

import { useState, useEffect, useRef } from 'react'

// --- Demo 2: cronómetro ---
function Cronometro() {
  const [ms, setMs] = useState(0)
  const [corriendo, setCorriendo] = useState(false)
  const intervalRef = useRef(null)

  const iniciar = () => {
    if (corriendo) return
    setCorriendo(true)
    intervalRef.current = setInterval(() => setMs(m => m + 10), 10)
  }

  const pausar = () => {
    clearInterval(intervalRef.current)
    setCorriendo(false)
  }

  const reset = () => {
    clearInterval(intervalRef.current)
    setCorriendo(false)
    setMs(0)
  }

  const seg = Math.floor(ms / 1000)
  const cent = Math.floor((ms % 1000) / 10)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ fontFamily: 'var(--fuente-mono)', fontSize: '2.5rem', fontWeight: 700, letterSpacing: '0.05em' }}>
        {String(seg).padStart(2, '0')}:{String(cent).padStart(2, '0')}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="btn primario" onClick={iniciar} disabled={corriendo}>Iniciar</button>
        <button className="btn secundario" onClick={pausar} disabled={!corriendo}>Pausar</button>
        <button className="btn secundario" onClick={reset}>Reset</button>
      </div>
    </div>
  )
}

export default function UseRef() {
  // --- Demo 1: referencia al DOM ---
  const inputRef = useRef(null)
  const [texto, setTexto] = useState('')

  // --- Demo 3: contador de renders ---
  const [valor, setValor] = useState('')
  const renderCount = useRef(0)
  renderCount.current += 1

  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo"><code>useRef</code></h1>
        <p className="seccion-subtitulo">
          Guarda un valor mutable que persiste entre renders <em>sin provocar un re-render</em>. También sirve para acceder directamente a nodos del DOM.
        </p>
        <div className="callout info">
          <strong>Sintaxis:</strong> <code>const ref = useRef(valorInicial)</code> — el valor vive en <code>ref.current</code>
        </div>
      </div>

      {/* DOM ref */}
      <div className="page-section">
        <div className="section-label">1 — Referencia al DOM</div>
        <div className="demo" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input
            ref={inputRef}
            className="input"
            placeholder="Haz clic en 'Enfocar'..."
            value={texto}
            onChange={e => setTexto(e.target.value)}
          />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn primario" onClick={() => inputRef.current.focus()}>
              Enfocar input
            </button>
            <button className="btn secundario" onClick={() => { setTexto(''); inputRef.current.focus() }}>
              Limpiar
            </button>
          </div>
        </div>
        <pre className="codigo">{`const inputRef = useRef(null)

<input ref={inputRef} />

<button onClick={() => inputRef.current.focus()}>
  Enfocar
</button>`}</pre>
      </div>

      {/* Cronómetro */}
      <div className="page-section">
        <div className="section-label">2 — Guardar ID de intervalo (sin causar re-render)</div>
        <div className="demo">
          <Cronometro />
        </div>
        <pre className="codigo">{`const intervalRef = useRef(null)

const iniciar = () => {
  intervalRef.current = setInterval(() => setMs(m => m + 10), 10)
}

const pausar = () => {
  clearInterval(intervalRef.current)   // accede sin re-render
}`}</pre>
        <div className="callout info" style={{ marginTop: '0.75rem' }}>
          Si guardáramos el ID en <code>useState</code>, cada <code>setInterval</code> provocaria un re-render innecesario.
        </div>
      </div>

      {/* Render counter */}
      <div className="page-section">
        <div className="section-label">3 — Contar renders (ref vs state)</div>
        <div className="demo" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input
            className="input"
            placeholder="Escribe algo para forzar re-renders..."
            value={valor}
            onChange={e => setValor(e.target.value)}
          />
          <div style={{ color: 'var(--gris)', fontSize: '0.9rem' }}>
            Este componente se ha renderizado <strong style={{ color: 'var(--azul)' }}>{renderCount.current}</strong> veces.
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--gris)' }}>
            <code>renderCount.current += 1</code> se actualiza en cada render pero no provoca uno nuevo.
          </p>
        </div>
        <pre className="codigo">{`const renderCount = useRef(0)
renderCount.current += 1   // se incrementa en cada render

// NO provoca re-render (a diferencia de useState)`}</pre>
      </div>

      {/* Comparación */}
      <div className="page-section">
        <div className="section-label">useState vs useRef</div>
        <div className="demo" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="tabla">
            <thead>
              <tr><th></th><th>useState</th><th>useRef</th></tr>
            </thead>
            <tbody>
              <tr><td>Persiste entre renders</td><td>Si</td><td>Si</td></tr>
              <tr><td>Provoca re-render al cambiar</td><td>Si</td><td>No</td></tr>
              <tr><td>Acceso al valor</td><td><code>valor</code></td><td><code>ref.current</code></td></tr>
              <tr><td>Uso tipico</td><td>UI reactiva</td><td>DOM, timers, valores previos</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

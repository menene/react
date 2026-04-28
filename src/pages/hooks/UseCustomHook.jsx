import { useState, useEffect, useRef } from 'react'

// ── Hook 1: useDebounce ────────────────────────────────────────────────────

function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

// ── Hook 2: useLocalStorage ────────────────────────────────────────────────

function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = (value) => {
    const next = value instanceof Function ? value(stored) : value
    setStored(next)
    localStorage.setItem(key, JSON.stringify(next))
  }

  return [stored, setValue]
}

// ── Hook 3: useToggle ──────────────────────────────────────────────────────

function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  const toggle = () => setValue(v => !v)
  const setOn  = () => setValue(true)
  const setOff = () => setValue(false)
  return [value, { toggle, setOn, setOff }]
}

// ── Hook 4: usePrevious ────────────────────────────────────────────────────

function usePrevious(value) {
  const ref = useRef(undefined)
  useEffect(() => { ref.current = value }, [value])
  return ref.current
}

// ── Demos ──────────────────────────────────────────────────────────────────

function DemoDebounce() {
  const [input, setInput] = useState('')
  const debounced = useDebounce(input, 500)
  const [llamadas, setLlamadas] = useState(0)

  useEffect(() => {
    if (debounced) setLlamadas(c => c + 1)
  }, [debounced])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <input
        className="input"
        placeholder="Escribe rápido..."
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.875rem' }}>
        <div style={{ padding: '0.625rem', background: 'var(--rojo-claro)', borderRadius: 'var(--radio)', border: '1px solid var(--rojo)' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--rojo)', marginBottom: '0.25rem' }}>VALOR INMEDIATO</div>
          <code>{input || '—'}</code>
        </div>
        <div style={{ padding: '0.625rem', background: 'var(--verde-claro)', borderRadius: 'var(--radio)', border: '1px solid var(--verde)' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--verde)', marginBottom: '0.25rem' }}>VALOR DEBOUNCED (500ms)</div>
          <code>{debounced || '—'}</code>
        </div>
      </div>
      <div style={{ fontSize: '0.82rem', color: 'var(--gris)' }}>
        Llamadas al "API" evitadas gracias al debounce: <strong style={{ color: 'var(--azul)' }}>{llamadas}</strong>
      </div>
    </div>
  )
}

function DemoLocalStorage() {
  const [nombre, setNombre] = useLocalStorage('custom-hook-nombre', '')
  const [contador, setContador] = useLocalStorage('custom-hook-contador', 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <input
        className="input"
        placeholder="Tu nombre (persiste al recargar)..."
        value={nombre}
        onChange={e => setNombre(e.target.value)}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn secundario" onClick={() => setContador(c => c - 1)}>−</button>
        <span style={{ fontFamily: 'var(--fuente-mono)', fontWeight: 700, fontSize: '1.25rem', minWidth: '2rem', textAlign: 'center' }}>{contador}</span>
        <button className="btn primario" onClick={() => setContador(c => c + 1)}>+</button>
        <button className="btn secundario" onClick={() => { setNombre(''); setContador(0) }}>Reset</button>
      </div>
      {nombre && (
        <div className="callout ok">
          Hola <strong>{nombre}</strong> — recarga la página, los datos persisten en <code>localStorage</code>.
        </div>
      )}
    </div>
  )
}

function DemoToggle() {
  const [modal, { toggle: toggleModal }] = useToggle(false)
  const [dark, { toggle: toggleDark, setOff }] = useToggle(false)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button className="btn primario" onClick={toggleModal}>
          {modal ? 'Cerrar modal' : 'Abrir modal'}
        </button>
        <button className="btn secundario" onClick={toggleDark}>
          {dark ? '☀️ Modo claro' : '🌙 Modo oscuro'}
        </button>
      </div>
      {modal && (
        <div style={{
          padding: '1rem', background: 'var(--azul-claro)', border: '1px solid var(--azul-borde)',
          borderRadius: 'var(--radio)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{ fontSize: '0.875rem' }}>Este es el contenido del modal</span>
          <button className="btn secundario" style={{ fontSize: '0.8rem' }} onClick={setOff}>✕</button>
        </div>
      )}
      {dark && (
        <div style={{ padding: '1rem', background: '#1e293b', color: '#e2e8f0', borderRadius: 'var(--radio)', fontSize: '0.875rem' }}>
          Modo oscuro activado
        </div>
      )}
    </div>
  )
}

function DemoPrevious() {
  const [count, setCount] = useState(0)
  const prev = usePrevious(count)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <button className="btn secundario" onClick={() => setCount(c => c - 1)}>−</button>
        <span style={{ fontFamily: 'var(--fuente-mono)', fontWeight: 700, fontSize: '1.5rem', minWidth: '3rem', textAlign: 'center' }}>{count}</span>
        <button className="btn primario" onClick={() => setCount(c => c + 1)}>+</button>
      </div>
      <div style={{ fontSize: '0.875rem', color: 'var(--gris)' }}>
        Valor anterior: <strong style={{ color: 'var(--azul)', fontFamily: 'var(--fuente-mono)' }}>
          {prev === undefined ? '—' : prev}
        </strong>
      </div>
    </div>
  )
}

// ── Página ─────────────────────────────────────────────────────────────────

export default function UseCustomHook() {
  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo">Custom Hooks</h1>
        <p className="seccion-subtitulo">
          Un custom hook es una funcion que empieza con <code>use</code> y puede llamar otros hooks.
          Sirven para extraer logica reutilizable de los componentes.
        </p>
        <div className="callout info">
          <strong>Patron:</strong> si dos componentes comparten logica con hooks, extráela a un custom hook.
          No comparte <em>estado</em>, comparte <em>logica</em>.
        </div>
      </div>

      {/* useDebounce */}
      <div className="page-section">
        <div className="section-label">1 — useDebounce</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--gris)', marginBottom: '0.75rem' }}>
          Retrasa la actualización de un valor hasta que el usuario deja de cambiar por N milisegundos. Ideal para búsquedas en tiempo real.
        </p>
        <div className="demo"><DemoDebounce /></div>
        <pre className="codigo">{`function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)   // cancela si value cambia antes
  }, [value, delay])
  return debounced
}

// Uso:
const busquedaDebounced = useDebounce(busqueda, 500)
// Conectar busquedaDebounced al filtro, no busqueda directamente`}</pre>
      </div>

      {/* useLocalStorage */}
      <div className="page-section">
        <div className="section-label">2 — useLocalStorage</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--gris)', marginBottom: '0.75rem' }}>
          Igual que <code>useState</code>, pero sincronizado con <code>localStorage</code>. El valor persiste entre recargas de página.
        </p>
        <div className="demo"><DemoLocalStorage /></div>
        <pre className="codigo">{`function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : initialValue
  })

  const setValue = (value) => {
    const next = value instanceof Function ? value(stored) : value
    setStored(next)
    localStorage.setItem(key, JSON.stringify(next))
  }

  return [stored, setValue]
}

// Uso — misma API que useState:
const [nombre, setNombre] = useLocalStorage('key', '')`}</pre>
      </div>

      {/* useToggle */}
      <div className="page-section">
        <div className="section-label">3 — useToggle</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--gris)', marginBottom: '0.75rem' }}>
          Encapsula un booleano con helpers <code>toggle</code>, <code>setOn</code> y <code>setOff</code> para no repetir la misma logica en cada componente.
        </p>
        <div className="demo"><DemoToggle /></div>
        <pre className="codigo">{`function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  const toggle = () => setValue(v => !v)
  const setOn  = () => setValue(true)
  const setOff = () => setValue(false)
  return [value, { toggle, setOn, setOff }]
}

// Uso:
const [open, { toggle, setOff }] = useToggle(false)
<button onClick={toggle}>Abrir/Cerrar</button>
<button onClick={setOff}>Cerrar siempre</button>`}</pre>
      </div>

      {/* usePrevious */}
      <div className="page-section">
        <div className="section-label">4 — usePrevious</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--gris)', marginBottom: '0.75rem' }}>
          Guarda el valor del render anterior usando <code>useRef</code>. Útil para comparar valores antes/después de un cambio.
        </p>
        <div className="demo"><DemoPrevious /></div>
        <pre className="codigo">{`function usePrevious(value) {
  const ref = useRef(undefined)
  useEffect(() => {
    ref.current = value   // se actualiza DESPUÉS del render
  }, [value])
  return ref.current      // devuelve el valor del render anterior
}

// Uso:
const prevCount = usePrevious(count)
// En el primer render: undefined
// En renders siguientes: el valor anterior de count`}</pre>
      </div>

      {/* Reglas */}
      <div className="page-section">
        <div className="section-label">Reglas de los custom hooks</div>
        <div className="demo" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="tabla">
            <thead><tr><th>Regla</th><th>Por qué</th></tr></thead>
            <tbody>
              <tr><td>El nombre debe empezar con <code>use</code></td><td>React lo identifica como hook y aplica las mismas reglas de linting</td></tr>
              <tr><td>Puede llamar otros hooks</td><td>Es su propósito: componer hooks existentes</td></tr>
              <tr><td>Cada llamada tiene su propio estado</td><td>No comparten estado entre sí — solo comparten la lógica</td></tr>
              <tr><td>Se aplican las mismas reglas que hooks normales</td><td>Solo en nivel superior, solo en componentes o custom hooks</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

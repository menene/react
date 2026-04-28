import { useState, useCallback, memo } from 'react'

// ---- Componente hijo memorizado ----
const BotonTarea = memo(function BotonTarea({ label, onClick }) {
  // Usamos un ref para contar renders sin causar re-renders adicionales
  const renders = { current: 0 }
  renders.current += 1

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.625rem 1rem',
      background: 'var(--gris-claro)',
      borderRadius: 'var(--radio)',
      border: '1px solid var(--borde)',
    }}>
      <button className="btn primario" style={{ fontSize: '0.85rem' }} onClick={onClick}>
        {label}
      </button>
    </div>
  )
})

// ---- Contador de renders visual ----
function RenderBadge({ label, count }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0' }}>
      <span style={{ fontSize: '0.9rem', minWidth: 180 }}>{label}</span>
      <span style={{
        fontFamily: 'var(--fuente-mono)',
        fontWeight: 700,
        color: 'var(--azul)',
        fontSize: '1.1rem',
      }}>
        {count}
      </span>
      <span style={{ fontSize: '0.8rem', color: 'var(--gris)' }}>renders</span>
    </div>
  )
}

export default function UseCallback() {
  const [contadorA, setContadorA] = useState(0)
  const [contadorB, setContadorB] = useState(0)
  const [rendersParent, setRendersParent] = useState(0)
  const [rendersConCB, setRendersConCB] = useState(0)
  const [rendersSinCB, setRendersSinCB] = useState(0)

  // Cada render del padre crea una nueva referencia → hijo con memo igual re-renderiza
  const incrementarSinCB = () => {
    setContadorA(c => c + 1)
    setRendersParent(c => c + 1)
    setRendersSinCB(c => c + 1)
  }

  // useCallback: misma referencia entre renders → memo del hijo funciona
  const incrementarConCB = useCallback(() => {
    setContadorB(c => c + 1)
    setRendersParent(c => c + 1)
    setRendersConCB(c => c + 1)
  }, [])

  return (
    <div className="page">
      <div>
        <h1 className="seccion-titulo"><code>useCallback</code></h1>
        <p className="seccion-subtitulo">
          Memoriza una funcion para que mantenga la misma referencia entre renders. Util al pasar callbacks a componentes hijos memoizados con <code>React.memo</code>.
        </p>
        <div className="callout info">
          <strong>Sintaxis:</strong> <code>const fn = useCallback(() =&gt; {'{ ... }'}, [deps])</code>
        </div>
      </div>

      {/* Demo */}
      <div className="page-section">
        <div className="section-label">Demo — con y sin useCallback</div>
        <div className="demo" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          <div className="callout warn">
            Cada vez que el padre re-renderiza, las funciones sin <code>useCallback</code> son funciones nuevas.
            Aunque el hijo use <code>React.memo</code>, igual re-renderiza porque su prop <code>onClick</code> cambio.
          </div>

          <div className="grid-2">
            <div>
              <div className="section-label" style={{ marginBottom: '0.75rem' }}>Sin useCallback</div>
              <BotonTarea label={`Contador A: ${contadorA}`} onClick={incrementarSinCB} />
              <pre className="codigo" style={{ marginTop: '0.75rem', fontSize: '0.78rem' }}>{`// Nueva funcion en cada render
const fn = () => { setContador(c => c+1) }

<Hijo onClick={fn} />`}</pre>
            </div>
            <div>
              <div className="section-label" style={{ marginBottom: '0.75rem' }}>Con useCallback</div>
              <BotonTarea label={`Contador B: ${contadorB}`} onClick={incrementarConCB} />
              <pre className="codigo" style={{ marginTop: '0.75rem', fontSize: '0.78rem' }}>{`// Misma referencia entre renders
const fn = useCallback(
  () => { setContador(c => c+1) },
  []
)

<Hijo onClick={fn} />`}</pre>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--borde)', paddingTop: '1rem' }}>
            <div className="section-label" style={{ marginBottom: '0.75rem' }}>Renders acumulados</div>
            <RenderBadge label="Padre (re-renders totales)" count={rendersParent} />
            <RenderBadge label="Hijo SIN useCallback" count={rendersSinCB} />
            <RenderBadge label="Hijo CON useCallback" count={rendersConCB} />
            <p style={{ fontSize: '0.82rem', color: 'var(--gris)', marginTop: '0.5rem' }}>
              Haz clic en ambos botones varias veces. El hijo con <code>useCallback</code> solo re-renderiza cuando <em>su propio</em> boton es presionado.
            </p>
          </div>
        </div>
      </div>

      {/* Cuando usar */}
      <div className="page-section">
        <div className="section-label">¿Cuándo usar useCallback?</div>
        <div className="callout ok">
          <strong>Usa useCallback cuando:</strong> pasas la funcion como prop a un componente envuelto en <code>React.memo</code>, o como dependencia de otro <code>useEffect</code> / <code>useMemo</code>.
        </div>
        <div className="callout warn" style={{ marginTop: '0.75rem' }}>
          <strong>No lo sobre-uses:</strong> <code>useCallback</code> tiene costo. Sin <code>React.memo</code> en el hijo, no hay beneficio.
        </div>
        <pre className="codigo" style={{ marginTop: '0.75rem' }}>{`// Patron tipico
const Hijo = memo(function Hijo({ onClick }) { ... })

function Padre() {
  const handleClick = useCallback(() => {
    // logica
  }, [])   // deps vacias = misma referencia siempre

  return <Hijo onClick={handleClick} />
}`}</pre>
      </div>
    </div>
  )
}

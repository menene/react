import { useState, useEffect, useRef } from 'react'

// ── Demo 1: Rastreador de clicks ─────────────────────────
function ClickTracker() {
  const [historial, setHistorial] = useState([])

  function handleClick(e) {
    const x = Math.round(e.nativeEvent.offsetX)
    const y = Math.round(e.nativeEvent.offsetY)
    setHistorial(prev => [{ x, y, id: Date.now() }, ...prev.slice(0, 5)])
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div
        onClick={handleClick}
        style={{
          height: '150px',
          background: 'var(--azul-claro)',
          border: '2px dashed var(--azul-borde)',
          borderRadius: 'var(--radio)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'crosshair',
          color: 'var(--azul)',
          fontSize: '0.9rem',
          userSelect: 'none',
        }}
      >
        Haz clic aquí
      </div>
      <div style={{ fontFamily: 'var(--fuente-mono)', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {historial.map((c, i) => (
          <span key={c.id} style={{ color: i === 0 ? 'var(--azul)' : 'var(--gris)' }}>
            {i === 0 ? '→' : ' '} x: {String(c.x).padStart(3)}, y: {String(c.y).padStart(3)}
          </span>
        ))}
        {historial.length === 0 && <span style={{ color: 'var(--gris)' }}>— sin clicks aún</span>}
      </div>
    </div>
  )
}

// ── Demo 2: Logger de teclado ─────────────────────────
function KeyboardLogger() {
  const [teclas, setTeclas] = useState([])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <input
        className="input"
        placeholder="Escribe aquí..."
        onKeyDown={e => {
          setTeclas(prev => [e.key, ...prev.slice(0, 19)])
        }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', minHeight: '2rem' }}>
        {teclas.length === 0 && <span style={{ color: 'var(--gris)', fontSize: '0.85rem' }}>— sin teclas aún</span>}
        {teclas.map((k, i) => (
          <span key={i} style={{
            padding: '0.2rem 0.5rem',
            background: i === 0 ? 'var(--azul)' : 'var(--gris-claro)',
            color: i === 0 ? 'white' : 'var(--gris-oscuro)',
            border: '1px solid var(--borde)',
            borderRadius: '4px',
            fontSize: '0.78rem',
            fontFamily: 'var(--fuente-mono)',
            transition: 'all 0.1s',
          }}>
            {k === ' ' ? '␣' : k}
          </span>
        ))}
      </div>
    </div>
  )
}

// ── Demo 3: Cronómetro ─────────────────────────
function Cronometro() {
  const [ms, setMs]               = useState(0)
  const [corriendo, setCorriendo] = useState(false)
  const [vueltas, setVueltas]     = useState([])
  const intervaloRef              = useRef(null)

  function iniciar() {
    if (corriendo) return
    setCorriendo(true)
    intervaloRef.current = setInterval(() => setMs(prev => prev + 10), 10)
  }

  function detener() {
    clearInterval(intervaloRef.current)
    setCorriendo(false)
  }

  function vuelta() {
    if (!corriendo) return
    const seg = Math.floor(ms / 1000)
    const cs  = Math.floor((ms % 1000) / 10)
    setVueltas(prev => [`${String(seg).padStart(2,'0')}.${String(cs).padStart(2,'0')}`, ...prev.slice(0, 4)])
  }

  function reiniciar() {
    clearInterval(intervaloRef.current)
    setCorriendo(false)
    setMs(0)
    setVueltas([])
  }

  useEffect(() => () => clearInterval(intervaloRef.current), [])

  const seg = Math.floor(ms / 1000)
  const cs  = Math.floor((ms % 1000) / 10)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
      <div style={{
        fontSize: '3rem',
        fontWeight: '700',
        fontFamily: 'var(--fuente-mono)',
        color: corriendo ? 'var(--verde)' : 'var(--gris-oscuro)',
        letterSpacing: '-0.02em',
      }}>
        {String(seg).padStart(2, '0')}.{String(cs).padStart(2, '0')}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="btn primario"   onClick={iniciar}   disabled={corriendo}>Iniciar</button>
        <button className="btn secundario" onClick={vuelta}    disabled={!corriendo}>Vuelta</button>
        <button className="btn secundario" onClick={detener}   disabled={!corriendo}>Detener</button>
        <button className="btn secundario" onClick={reiniciar}>Reiniciar</button>
      </div>
      {vueltas.length > 0 && (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {vueltas.map((v, i) => (
            <span key={i} style={{
              fontFamily: 'var(--fuente-mono)',
              fontSize: '0.85rem',
              padding: '0.2rem 0.6rem',
              background: i === 0 ? 'var(--verde-claro)' : 'var(--gris-claro)',
              border: '1px solid var(--borde)',
              borderRadius: '4px',
              color: i === 0 ? 'var(--verde)' : 'var(--gris)',
            }}>
              Vuelta {vueltas.length - i}: {v}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Demo 4: Formulario con validación ─────────────────────────
function FormularioValidado() {
  const [form, setForm]       = useState({ nombre: '', email: '', mensaje: '' })
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  function validar(f) {
    const e = {}
    if (!f.nombre.trim())         e.nombre  = 'El nombre es requerido'
    if (!f.email.includes('@'))   e.email   = 'Email inválido'
    if (f.mensaje.trim().length < 10)
      e.mensaje = `Mínimo 10 caracteres (tienes ${f.mensaje.trim().length})`
    return e
  }

  function set(campo) {
    return e => {
      const nuevo = { ...form, [campo]: e.target.value }
      setForm(nuevo)
      if (errores[campo]) {
        const { [campo]: _, ...resto } = errores
        setErrores(resto)
      }
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const e2 = validar(form)
    if (Object.keys(e2).length) { setErrores(e2); return }
    setEnviado(true)
  }

  if (enviado) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div className="callout ok">¡Enviado! Hola, <strong>{form.nombre}</strong>.</div>
        <button className="btn secundario" onClick={() => { setForm({ nombre: '', email: '', mensaje: '' }); setEnviado(false) }}>
          Nuevo mensaje
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
      {[
        { campo: 'nombre', tipo: 'text',     placeholder: 'Nombre' },
        { campo: 'email',  tipo: 'text',     placeholder: 'Email' },
      ].map(({ campo, tipo, placeholder }) => (
        <div key={campo}>
          <input
            className="input"
            type={tipo}
            placeholder={placeholder}
            value={form[campo]}
            onChange={set(campo)}
            style={errores[campo] ? { borderColor: 'var(--rojo)' } : {}}
          />
          {errores[campo] && <p style={{ color: 'var(--rojo)', fontSize: '0.78rem', marginTop: '0.2rem' }}>{errores[campo]}</p>}
        </div>
      ))}
      <div>
        <textarea
          className="input"
          placeholder="Mensaje (mínimo 10 caracteres)"
          rows={3}
          value={form.mensaje}
          onChange={set('mensaje')}
          style={{ resize: 'vertical', ...(errores.mensaje ? { borderColor: 'var(--rojo)' } : {}) }}
        />
        {errores.mensaje && <p style={{ color: 'var(--rojo)', fontSize: '0.78rem', marginTop: '0.2rem' }}>{errores.mensaje}</p>}
      </div>
      <button className="btn primario" type="submit">Enviar</button>
    </form>
  )
}

// ── Página ─────────────────────────
export default function SeccionEventos() {
  return (
    <div className="grid-2" style={{ gap: '1rem' }}>
      <div className="demo">
        <div className="demo-label">onClick — posición del click</div>
        <ClickTracker />
      </div>
      <div className="demo">
        <div className="demo-label">onKeyDown — historial de teclas</div>
        <KeyboardLogger />
      </div>
      <div className="demo" style={{ gridColumn: '1 / -1' }}>
        <div className="demo-label">onClick + setInterval — cronómetro con vueltas</div>
        <Cronometro />
      </div>
      <div className="demo" style={{ gridColumn: '1 / -1' }}>
        <div className="demo-label">onSubmit + onChange — formulario con validación</div>
        <FormularioValidado />
      </div>
    </div>
  )
}

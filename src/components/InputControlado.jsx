import { useState } from 'react'

function InputControlado() {
  const [texto, setTexto] = useState('')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <input
        className="input"
        placeholder="Escribe algo..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <p style={{ fontSize: '0.9rem' }}>
        Escribiste: <strong>{texto || '—'}</strong>
        {texto && (
          <span style={{ color: 'var(--gris)', marginLeft: '0.5rem' }}>
            ({texto.length} {texto.length === 1 ? 'caracter' : 'caracteres'})
          </span>
        )}
      </p>
    </div>
  )
}

export default InputControlado

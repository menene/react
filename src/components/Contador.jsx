import { useState } from 'react'

function Contador({ inicio = 0 }) {
  const [conteo, setConteo] = useState(inicio)

  return (
    <div className="contador">
      <button
        className="btn secundario"
        onClick={() => setConteo(conteo - 1)}
      >
        −
      </button>
      <span className="contador-valor">{conteo}</span>
      <button
        className="btn primario"
        onClick={() => setConteo(conteo + 1)}
      >
        +
      </button>
    </div>
  )
}

export default Contador

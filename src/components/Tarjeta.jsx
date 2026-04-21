function Tarjeta({ titulo, precio, disponible }) {
  return (
    <div className="tarjeta">
      <h2>{titulo}</h2>
      <p className="precio">Q{precio.toLocaleString()}</p>
      {disponible
        ? <span className="badge verde">En stock</span>
        : <span className="badge rojo">Agotado</span>
      }
    </div>
  )
}

export default Tarjeta

// Componente presentacional: solo recibe props y renderiza UI.
// No tiene state propio. Fácil de reutilizar y testear.
function TarjetaUsuario({ nombre, email, rol }) {
  const inicial = nombre?.charAt(0)?.toUpperCase() ?? '?'

  return (
    <div className="tarjeta-usuario">
      <div className="avatar">{inicial}</div>
      <div>
        <h2>{nombre}</h2>
        <p>{email}</p>
        {rol && (
          <p style={{ marginTop: '0.3rem' }}>
            <span className="badge verde">{rol}</span>
          </p>
        )}
      </div>
    </div>
  )
}

export default TarjetaUsuario
